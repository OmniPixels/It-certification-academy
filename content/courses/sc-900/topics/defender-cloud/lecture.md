## Ask whether the environment is configured safely

Microsoft Defender for Cloud offers cloud security posture management and cloud workload protection capabilities. Posture management identifies assets and misconfigurations across supported environments, produces recommendations and helps track progress. A recommendation that storage access is too broad is a signal for review. Compare the recommendation with data classification, business use and compensating safeguards before changing production.

A security policy defines required outcomes or configuration constraints for the organization. A standard groups control requirements, including regulatory or industry expectations where appropriate. Recommendations translate findings into proposed work. A dashboard or secure score can help prioritize activity based on measured conditions. A score does not prove legal compliance and does not represent every risk.

## Protect running workloads

Workload protection adds defenses and alerts for supported resources through appropriate plans. Capabilities can vary across servers, databases, containers, and storage. Plan requirements, onboarding, permissions and coverage differ by workload. Check which resources are in scope and which relevant features actually run. A database alert about suspicious behavior involves operational triage, while an unused storage account with public configuration is a posture finding even if no alert has fired.

## Respond to an example finding

A library creates a cloud service and discovers a recommendation to disable unrestricted public access to sensitive storage. Confirm the intended access path, test private access for legitimate clients, and plan the change with rollback. After the change, check the recommendation and actual connectivity. Keep workload monitoring running to alert on unexpected access or runtime activity. Remediation evidence should be tied to an owner and a date.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Defender for Cloud overview](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction), accessed December 9, 2026.
