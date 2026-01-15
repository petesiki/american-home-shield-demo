import {ZuploContext, ZuploRequest} from "@zuplo/runtime";

type MyPolicyOptionsType = {
  role: string;
};

export default async function policy(
  request: ZuploRequest,
  context: ZuploContext,
  options: MyPolicyOptionsType,
  policyName: string
) {
  // your policy code goes here, and can use the options to perform any
  // configuration
  // See the docs: https://www.zuplo.com/docs/policies/custom-code-inbound

  // if theres an api key and it has a section roles that includes "admin" in that list, then say ok , otherwise reject

  if (request.user.data.roles.includes(options.role)) {
    return request;
  }

  return new Response('Luis says upgrade to admin if you want to call this route', {status: 403});
}
