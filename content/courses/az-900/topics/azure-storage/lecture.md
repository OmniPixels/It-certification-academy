## Learning objectives

By the end of this lesson you should be able to:

- Compare Azure Storage services: Blob, Files, Queue, Table, and Disk.
- Describe storage account types and access tiers.
- Compare redundancy options: LRS, ZRS, GRS, and GZRS.
- Identify tools for moving files and migrating workloads, including AzCopy, Storage Explorer, Azure File Sync, Azure Migrate, and Data Box.

## Storage accounts

A **storage account** provides a unique namespace for your Azure Storage data that is accessible from anywhere in the world over HTTP or HTTPS. Its name must be globally unique, 3 to 24 characters of lowercase letters and numbers, because it becomes part of the public endpoint, for example `https://libraryarchive.blob.core.windows.net`.

Common account types:

- **Standard general-purpose v2:** the recommended default for blobs, files, queues, and tables. Supports all redundancy options.
- **Premium block blobs, premium file shares, and premium page blobs:** use solid-state drives for low latency and high transaction rates.

## Storage services

![A diagram shows a storage account containing five services: Blob for unstructured objects such as images and backups, Files for SMB and NFS file shares, Queue for messages between application parts, Table for NoSQL key-value data, and Disks for virtual machine disks. Below, the blob access tiers are shown from hot to cool to cold to archive, with storage cost decreasing and access cost and latency increasing. On the right, four redundancy options are shown: LRS keeps three copies in one datacenter, ZRS spreads three copies across availability zones, GRS adds three copies in a paired region, and GZRS combines zone redundancy with a paired region copy.](/graphics/az/azure-storage.svg)

| Service | Use it for |
| --- | --- |
| **Azure Blob Storage** | Massive amounts of unstructured data: images, documents, video, backups, logs, data for analytics |
| **Azure Files** | Fully managed file shares accessible over SMB or NFS, mountable by cloud or on-premises machines |
| **Azure Queue Storage** | Storing large numbers of messages for asynchronous processing between application components |
| **Azure Table Storage** | Structured, non-relational (NoSQL) key-attribute data |
| **Azure Disk Storage** | Block-level managed disks for Azure virtual machines |

## Blob access tiers

Blob Storage offers **access tiers** to balance storage cost against access cost:

- **Hot:** frequently accessed data, such as images for a website. Highest storage cost, lowest access cost.
- **Cool:** infrequently accessed data stored for at least 30 days, such as short-term backups.
- **Cold:** rarely accessed data stored for at least 90 days.
- **Archive:** rarely accessed data stored for at least 180 days, with flexible latency requirements, such as long-term backups and compliance archives. Data is offline and must be **rehydrated** to an online tier, which can take hours, before it can be read.

Only hot, cool, and cold can be set as an account's default tier; archive is set per blob. **Lifecycle management** policies can move blobs to cooler tiers automatically as they age.

## Redundancy options

Azure Storage always keeps multiple copies of your data. You choose how widely they are spread:

| Option | Copies and placement | Protects against |
| --- | --- | --- |
| **LRS** (locally redundant) | 3 copies in one datacenter in the primary region | Drive and server rack failures |
| **ZRS** (zone-redundant) | 3 copies across 3 availability zones in the primary region | A datacenter or zone failure |
| **GRS** (geo-redundant) | LRS in the primary region plus LRS in the paired secondary region | A whole-region disaster |
| **GZRS** (geo-zone-redundant) | ZRS in the primary region plus LRS in the secondary region | Zone failure and regional disaster |

With GRS and GZRS, the secondary region is not readable unless there is a failover. **RA-GRS** and **RA-GZRS** add **read access** to the secondary region at any time. LRS is cheapest and least durable; GZRS offers the highest durability.

## Moving files

- **AzCopy:** a command-line tool to copy blobs or files to or from a storage account, and between accounts. It is a one-direction copy, not a sync.
- **Azure Storage Explorer:** a free desktop application with a graphical interface for managing storage on Windows, macOS, and Linux. It uses AzCopy behind the scenes.
- **Azure File Sync:** centralizes file shares in Azure Files while keeping the compatibility of an on-premises Windows file server. It caches frequently used files locally and can tier less-used files to the cloud. It keeps files in **sync** both ways.

## Migration options

- **Azure Migrate:** a central hub to discover, assess, and migrate on-premises servers, databases, web apps, and virtual desktops to Azure. It includes tools for discovery and assessment, server migration, database migration, and web app migration.
- **Azure Data Box:** a physical, ruggedized storage device (about 80 TB usable) that Microsoft ships to you. You copy data onto it and ship it back, and the data is uploaded to Azure. It suits **large data volumes** where network transfer is too slow or expensive, remote sites with limited connectivity, or exporting data out of Azure for disaster recovery. Data is encrypted, and the device is wiped after use.

## Real-world scenario

The library stores digitized photographs in Blob Storage. New scans sit in the hot tier while volunteers tag them; a lifecycle policy moves them to cool after 60 days and to archive after a year. The account uses GZRS because the collection is irreplaceable. Branch staff share documents through Azure Files kept in sync with a local server using Azure File Sync. The initial 60 TB of historical scans were too large to upload over the branch's connection, so they were shipped on an Azure Data Box.

## Common misconceptions

- *"Archive data can be read instantly."* It must be rehydrated first, which can take hours.
- *"AzCopy keeps folders in sync."* AzCopy copies; Azure File Sync synchronizes.
- *"GRS lets me read the secondary copy anytime."* That requires RA-GRS or RA-GZRS.

## Key takeaways

- Storage accounts provide a globally unique namespace; general-purpose v2 is the usual choice.
- Blob for objects, Files for shares, Queue for messages, Table for NoSQL, Disk for VMs.
- Hot, cool, cold, and archive tiers trade storage cost against access cost and latency.
- LRS, ZRS, GRS, and GZRS spread copies over a datacenter, zones, or regions.
- AzCopy and Storage Explorer copy data; File Sync syncs; Azure Migrate and Data Box move workloads and bulk data.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Storage redundancy](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy), accessed December 9, 2026.
- [Access tiers for blob data](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview), accessed December 9, 2026.
