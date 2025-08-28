import json

def lambda_handler(event, context):
    claims = (
        event.get('requestContext', {})
             .get('authorizer', {})
             .get('claims', {})
    )
    email = claims.get('email') or claims.get('cognito:username') or '訪客'
    message = f"歡迎{email}加入30天AWS系列！"
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type,Authorization',
            'Access-Control-Allow-Methods': 'GET,OPTIONS'
        },
        'body': json.dumps({
            'message': message,
            'email': email
        })
    }
