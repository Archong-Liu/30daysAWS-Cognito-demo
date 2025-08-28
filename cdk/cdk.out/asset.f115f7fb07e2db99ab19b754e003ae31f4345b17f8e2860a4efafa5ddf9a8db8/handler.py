import json

def lambda_handler(event, context):
    claims = (
        event.get('requestContext', {})
             .get('authorizer', {})
             .get('claims', {})
    )
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type,Authorization',
            'Access-Control-Allow-Methods': 'GET,OPTIONS'
        },
        'body': json.dumps({
            'claims': claims
        })
    }
