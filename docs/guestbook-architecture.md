# Guest Book architecture

The Guest Book lets exhibition visitors submit a first name and surname. Approved signatures appear on the ruled page with a server-generated signing date in UTC.

## AWS services

| Service | Role |
| --- | --- |
| Amazon S3 and Amazon CloudFront | Serve the exhibition and its Guest Book interface. A separate private S3 location holds the moderation policy. |
| Amazon API Gateway | Accepts signature submissions and returns approved entries to the website. |
| AWS Lambda | Runs the Python Policy Agent, validates submissions and records approvals. |
| Amazon Bedrock | Runs the foundation model that assesses both fields together against the moderation policy. |
| Amazon DynamoDB | Stores approved names and their UTC timestamps. |
| Amazon CloudWatch | Records request metadata and backend errors. Application error messages omit submitted names. |

## Moderation flow

1. The browser sends the two name fields. Python normalises each field to Unicode NFC and requires 1 to 14 letters.
2. The Policy Agent reads the private policy from S3 and sends it to the model as grounding. The assessment considers both fields together, including expressions disguised or split across them.
3. The model returns `approve`, `reject` or `review`. An explicit approval allows Lambda to store the names and timestamp. The public list contains approved signatures only.

## Source and configuration

The [Jupyter notebook](../notebooks/guestbook-policy-agent.ipynb) explains and contains the Python logic. It includes a local example of name validation. The [export script](../scripts/export_policy_agent.py) builds the [Lambda module](../scripts/policy_agent.py) from the notebook cells tagged `lambda-runtime`.

The hosted site sets the Guest Book API URL in the form’s `data-endpoint` attribute during deployment. Backend resource settings come from the Lambda environment. The poster and opening video are served alongside the site assets.
