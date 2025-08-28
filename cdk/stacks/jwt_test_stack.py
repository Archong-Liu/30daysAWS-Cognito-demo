from aws_cdk import (
    Stack,
    aws_apigateway as apigw,
    aws_lambda as _lambda,
    aws_cognito as cognito,
    aws_iam as iam,
    CfnOutput,
)

from constructs import Construct

from typing import Optional, Dict, Any

class JwtTestStack(Stack):
    def __init__(self, scope: Construct, construct_id: str, *, env_vars: Optional[Dict[str, Any]] = None, **kwargs) -> None:
        super().__init__(scope, construct_id, **kwargs)
        env_vars = env_vars or {}

        # 從環境變數讀取 User Pool Id（.env -> app.py 載入）
        user_pool_id = env_vars.get("REACT_APP_COGNITO_USER_POOL_ID", "ap-east-1_xxxxxxxxx")
        user_pool = cognito.UserPool.from_user_pool_id(self, "ImportedUserPool", user_pool_id)

        authorizer = apigw.CognitoUserPoolsAuthorizer(self, "JwtAuthorizer", cognito_user_pools=[user_pool])

        fn = _lambda.Function(self, "JwtEchoFunction",
            runtime=_lambda.Runtime.PYTHON_3_9,
            handler="handler.lambda_handler",
            code=_lambda.Code.from_asset("../lambda/jwt_test")
        )

        api = apigw.RestApi(
            self,
            "JwtTestApi",
            rest_api_name="JWT Test API",
            description="Echo JWT claims",
            default_cors_preflight_options=apigw.CorsOptions(
                allow_origins=apigw.Cors.ALL_ORIGINS,
                allow_methods=["GET", "OPTIONS"],
                allow_headers=["Authorization", "Content-Type"]
            )
        )

        echo = api.root.add_resource("echo")
        echo_lambda = apigw.LambdaIntegration(fn)

        echo.add_method("GET", echo_lambda,
            authorizer=authorizer,
            authorization_type=apigw.AuthorizationType.COGNITO
        )

        # 明確授權 API Gateway 調用 Lambda（避免權限錯誤）
        fn.add_permission(
            "ApiGatewayInvoke",
            principal=iam.ServicePrincipal("apigateway.amazonaws.com"),
            action="lambda:InvokeFunction",
            source_arn=f"arn:aws:execute-api:{Stack.of(self).region}:{Stack.of(self).account}:{api.rest_api_id}/*/GET/echo"
        )

        CfnOutput(self, "ApiUrl", value=api.url)
