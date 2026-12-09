## Choose the data interface

Blob Storage stores objects such as scans, backups, or images. Azure Files exposes managed file shares for compatible clients. Queue Storage stores messages to decouple application components. Table Storage holds key-addressed structured data in a schemaless store. A storage account provides a management and billing boundary for its supported services. General-purpose v2 accounts support several services, while premium offerings target specific workload characteristics. Confirm account capabilities when planning.

## Balance speed, price and failure scope

Access tiers relate storage price, access costs and readiness. Hot supports frequently accessed blob data. Cool and cold can cost less to store and more to access. Archive is offline and typically requires rehydration before access. Retention duration rules and transaction costs affect the economics. Keep actively borrowed document scans in a tier compatible with response time and move older material if access requirements permit.

Locally redundant storage (LRS) replicates within a primary location. Zone-redundant storage (ZRS) spreads copies across zones in the primary region. Geo-redundant options add replication to a secondary region. Geo-zone-redundant combines zonal protection in the primary region with geographic replication. Read-access variants expose a secondary read endpoint. Geographic replication is asynchronous, so an incident can lose recent writes. Replication also cannot substitute for independent recovery options.

## Move data by workload

AzCopy is a command-line tool for supported transfers. Azure Storage Explorer gives a graphical way to browse and move data. Azure File Sync can synchronize Azure Files with Windows Server file shares and cache frequently used data locally. Azure Migrate helps assess and migrate supported workloads, including servers. Azure Data Box can assist with large offline data transfers where network bandwidth or time is constrained. A migration plan should verify permissions, data integrity, and the destination before retiring the source.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Storage redundancy](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy), accessed December 9, 2026.
