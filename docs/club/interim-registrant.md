# Interim registrant for sthlmpickleball.se

> Status 2026-12-26. Interim solution until the association has its own AWS account and the name change is registered.

## Summary

- **Domain:** `sthlmpickleball.se`
- **Registered:** 2026-12-25, expires 2027-12-25, auto-renew enabled
- **Legal registrant:** RabbitEye AB, org.nr 559002-6661
- **Technical contact:** Peter Ericsson, `peter@rabbiteye.se`
- **AWS account used:** `599717317392` (existing RabbitEye account, IAM user `PeterRabbit`)
- **Intended owner:** STHLM Pickleball Club, org.nr 802550-2371 (previously Friends of Pickla)

The association's name change to STHLM PICKLEBALL CLUB is being handled at Skatteverket by Magnus Ehntorp (ordförande). While that is pending, the domain is registered with RabbitEye AB as registrant instead of waiting or registering with the old association name. RabbitEye AB is therefore the legal domain holder until the domain is transferred to the association's own account.

The board should confirm and minute this interim arrangement. The domain, website and email are intended for the association and are not a RabbitEye AB asset.

## Services and resources in use

- Route 53 registered domain: `sthlmpickleball.se`
- Route 53 hosted zone: `Z00809772W7RBQTDKJYSB`
- ACM certificate (us-east-1): covers `sthlmpickleball.se` and `www.sthlmpickleball.se`
- CloudFront distribution: `E1IUSY736AFY49` (`dwpap92sqlxin.cloudfront.net`)
- CloudFront function: `sthlmpickleball-club`
- S3 bucket: `rabbiteye-placeholder-sthlmpickleball-se`
- CloudFront OAC: `E5APMHWBUILQH`
- Email: Migadu, mailbox/forwarding for `hello@sthlmpickleball.se`

AWS resources created for the domain are tagged `Project=sthlmpickleball`, `Customer=sthlmpickleball`, `Domain=sthlmpickleball.se` and `ManagedBy=rabbiteye` where the service supports tags.

## Costs

- `.se` registration and renewal: **$32 USD/year** (auto-renew)
- Route 53 hosted zone: normally **$0.50 USD/month** for zones 0–25, plus queries
- CloudFront/S3/ACM: usage-based and currently small
- Payment goes through the existing RabbitEye AWS account until transfer

## Transfer plan

1. Complete the Skatteverket name change and obtain an organisation certificate for STHLM PICKLEBALL CLUB, org.nr 802550-2371.
2. Create an association-owned AWS account with MFA, billing, budget alerts and restricted IAM users.
3. Recreate/move the site resources (S3, CloudFront, ACM certificate, function) or move the domain registration first and keep the hosted zone service stable.
4. Transfer the domain registration to the association's AWS account, then update registrant/admin/tech contacts to the association. Expect `.se` verification via AWS Support; AWS notes that `.se` has no transfer lock or privacy protection.
5. Move email from Migadu to Google Workspace for Nonprofits after approval; replace MX/SPF/DKIM/DMARC at cutover and keep Migadu active during migration.
6. Verify DNS, HTTPS, email delivery/authentication, then close/unlink the old RabbitEye resources and payment responsibility.

Until transfer is complete, keep `peter@rabbiteye.se` as a working contact address and keep auto-renew enabled.
