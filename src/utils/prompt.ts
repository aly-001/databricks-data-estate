export const buildResearchPrompt = (companyInput: string): string => {
  const company = companyInput.trim() || '[company-domain]'

  return `for ${company}, use all the public data you can get to search up what databases and data processing, ml tools, dashboard tools etc. basically all the tech they use. Once you're done, create a json that describes the data flow or data estate inventory. We have the following cells: source, description, cloud?(yes/no), size of data, latency, ingest, process, warehouse, consume

Here's an example of the JSON I'd like you to output:

{
  "rows": [
    {
      "id": "mistplay_app_events_aws_pipeline",
      "row_label": "Mistplay Android app event telemetry",
      "cells": {
        "source": {
          "value": "Mistplay Android app event telemetry",
          "confidence": 0.98,
          "evidence": [
            {
              "title": "Mistplay: Improving Business Analytics with Amazon S3 and Amazon Athena",
              "url": "https://aws.amazon.com/blogs/startups/mistplay-improving-business-analytics-with-amazon-s3-amazon-athena/",
              "note": "Describes Android events flowing to Kinesis Firehose then S3, queried via Athena."
            }
          ]
        }
      }
    }
  ]
}

Return only the full json in a code snippet.`
}
