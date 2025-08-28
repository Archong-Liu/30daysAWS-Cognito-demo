import os
from aws_cdk import App, Environment
from stacks.jwt_test_stack import JwtTestStack
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

app = App()

account = os.getenv("AWS_ACCOUNT_ID", "390402542308")
region = os.getenv("AWS_REGION", "ap-east-1")

user_pool_id = os.getenv("REACT_APP_COGNITO_USER_POOL_ID", "ap-east-1_xxxxxxxxx")

JwtTestStack(
    app,
    "JwtTestStack",
    env=Environment(account=account, region=region),
    env_vars={"REACT_APP_COGNITO_USER_POOL_ID": user_pool_id},
)

app.synth()