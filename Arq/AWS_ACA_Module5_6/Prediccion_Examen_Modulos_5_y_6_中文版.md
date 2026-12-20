# Módulos 5 y 6 预测题 — 中文版

> 这是根据你 AulaVirtual 中 Módulos 2,3,4 考试的题型，以及老师给的重点，推测出的 M5/M6 题目，**不是已经发布的真题**。  
> 共 40 题：Module 5 为 15 道核心题 + 5 道补充题；Module 6 同样。  
> 题目全部译成中文，AWS 服务名保留英文；括号中保留考试常见的西语/英语关键词。

---

# Module 5：Adding a Compute Layer Using Amazon EC2

## 核心预测题

**P1.** 一家公司需要完全控制操作系统和处理器类型，并要运行几乎所有类型的工作负载。应该选择哪项服务？  
A. AWS Lambda  
B. Amazon EC2  
C. AWS Elastic Beanstalk  
D. Amazon Lightsail

**答案：B。** EC2 属于 IaaS，可以完全控制实例。

**P2.** 以下哪项最准确地描述了不同计算服务类别之间的区别？  
A. 虚拟机、容器和 VPS 提供更强的控制力和可定制性；PaaS 和无服务器服务更强调快速部署、减少基础设施管理。  
B. PaaS 和无服务器服务对基础设施的控制力比 EC2 更强。  
C. Amazon EC2 是无服务器服务。  
D. Amazon Lightsail 是无服务器函数服务。

**答案：A。** 这是“控制力”与“部署速度”的权衡。

**P3.** 启动实例时，AMI 提供哪三项内容？  
A. 实例类型、密钥对和 security group  
B. 根卷模板、启动许可（launch permissions）和块设备映射（block device mappings）  
C. VPC、子网和路由表  
D. IAM 角色、user data 和 metadata

**答案：B。** AMI 包含根卷模板、启动许可和块设备映射。

**P4.** 以下哪项**不是**使用 AMI 的好处？  
A. 可重复（Repeatability）  
B. 可复用（Reusability）  
C. 可恢复（Recoverability）  
D. 自动给正在运行的实例打补丁

**答案：D。** AMI 不会更新运行中的实例，必须重新配置后再创建新 AMI。

**P5.** 管理员要更改一批实例的实例类型，这些实例有的由 EBS 支持的 AMI 启动，有的由 instance store 支持的 AMI 启动。哪种方法有效？  
A. 停止所有实例，然后更改所有实例的类型。  
B. 只停止由 EBS 支持的实例，修改其类型，再启动。  
C. 在实例运行期间直接修改类型。  
D. 不停止实例，直接从原 AMI 重新创建所有实例。

**答案：B。** EBS-backed 实例可以停止并更改类型；instance-store-backed 实例不能停止，也不能更改实例类型。

**P6.** 以下哪项描述的是 Amazon EBS？  
A. 本地临时存储，实例停止时数据丢失。  
B. 网络附加的持久化块存储，只能在同一个可用区内挂载，并支持快照。  
C. 多个 Linux 实例共享的文件系统。  
D. 使用 SMB 的 Windows 共享文件系统。

**答案：B。** EBS 是持久化块存储；A、C、D 分别是 instance store、EFS、FSx。

**P7.** 两个位于不同可用区的 Linux 实例需要同时访问同一个文件系统。应使用哪项服务？  
A. Amazon EBS  
B. Instance store  
C. Amazon EFS  
D. Amazon FSx for Windows File Server

**答案：C。** EFS 是 Linux 共享文件系统，可在每个可用区配置 mount target。

**P8.** 在实例类型名称 **c7gn.xlarge** 中，数字 7 和字母 g 分别表示什么？  
A. 7 = 第 7 代；g = Graviton  
B. 7 = 规格大小；g = GPU  
C. 7 = 实例家族；g = EBS 优化  
D. 7 = 第 7 代；g = 通用型

**答案：A。** 7 表示第 7 代，g 表示 AWS Graviton 处理器。

**P9.** 哪种实例家族最适合需要大量随机 I/O 的事务型数据库？  
A. 通用型（M/T）  
B. 内存优化型（R/X）  
C. 存储优化型（I/D/H）  
D. 加速计算型（P/G）

**答案：C。** 存储优化型实例适合高 IOPS、随机访问的负载。

**P10.** 关于 EC2 实例的 user data，以下哪项正确？  
A. 在实例启动时运行，通常只在第一次启动时执行。  
B. 每次实例停止时都会运行。  
C. 只能用于 Windows 实例。  
D. 它会替代 security group。

**答案：A。** user data 是实例首次启动时的初始化脚本，Linux 和 Windows 都可以用。

**P11.** 一个应用需要获取由 Auto Scaling 组启动的每台实例的 MAC 地址。它应使用什么？  
A. Elastic IP  
B. 在 user data 中查询实例元数据（instance metadata）  
C. security group  
D. AMI 的 launch permission

**答案：B。** 在实例内部访问 `169.254.169.254/latest/meta-data/` 即可读取，user data 可在启动时读取。

**P12.** 一个工作负载至少运行一年，位于同一 Region，整体稳定，但偶尔需要在同一家族内使用更大的规格。哪种购买方式成本最低？  
A. Dedicated Hosts  
B. Compute Savings Plans  
C. EC2 Instance Savings Plans  
D. On-Demand Instances

**答案：C。** EC2 Instance Savings Plans 可在同一 Region、同一家族内更改规格。

**P13.** 某公司需要保证在特定可用区获得 On-Demand 容量。应使用什么？  
A. Savings Plans  
B. Reserved Instances  
C. Spot Instances  
D. On-Demand Capacity Reservations

**答案：D。** On-Demand Capacity Reservations 保证指定可用区的容量；Savings Plans 和 Reserved Instances 主要是价格承诺。

**P14.** “自动化计算资源保护”属于 AWS Well-Architected Framework 的哪个支柱？  
A. 运营卓越（Operational Excellence）  
B. 安全（Security）  
C. 性能效率（Performance Efficiency）  
D. 可持续性（Sustainability）

**答案：B。** “自动化计算保护”属于安全支柱。

**P15.** 哪个服务可以评估现有的 EC2 实例，并推荐合适的实例类型和大小？  
A. AWS Cost Explorer  
B. AWS Compute Optimizer  
C. Amazon CloudWatch  
D. AWS Config

**答案：B。** Compute Optimizer 会分析利用率并给出实例类型和大小建议。

## 补充题

**E1.** 哪种 EBS 卷类型面向吞吐量，适合大数据，且**不能**作为启动卷？  
A. gp2  
B. io1  
C. st1  
D. sc1

**答案：C。** st1 是吞吐优化型 HDD，不能作为启动卷。

**E2.** 与 EBS 相比，Amazon EFS 有什么优势？  
A. 可以由多个 Linux 实例同时挂载。  
B. 只能用于 Windows。  
C. 是本地临时存储。  
D. 不能自动扩展。

**答案：A。** EFS 是共享文件系统；EBS 通常附加到单个实例。

**E3.** 哪种 AMI 虚拟化类型性能最好？  
A. HVM  
B. PV  
C. SMB  
D. NFS

**答案：A。** HVM 是推荐的虚拟化类型。

**E4.** 哪种来源的 AMI **未经过 AWS 验证**？  
A. Quick Start  
B. My AMIs  
C. AWS Marketplace  
D. Community AMIs

**答案：D。** Community AMIs 由第三方共享，未经过 AWS 验证。

**E5.** 哪个服务提供简单的 VPS，月费低且可预测，适合小型网站？  
A. Amazon EC2  
B. Amazon Lightsail  
C. AWS Fargate  
D. AWS Lambda

**答案：B。** Lightsail 面向简单项目，价格可预测。

---

# Module 6：Adding a Database Layer

## 核心预测题

**P1.** 以下哪项最准确地描述关系型数据库？  
A. 严格模式，数据存于表中，用 SQL 查询，支持 ACID 事务。  
B. 灵活模式，key-value 模型。  
C. 图模型，用节点和边表示关系。  
D. 只把数据存储在内存中。

**答案：A。** 关系型数据库使用表、严格模式、SQL，并支持 ACID。

**P2.** 某公司需要一种 NoSQL 数据库，服务数百万用户，元素的属性不可预测，并且需要横向扩展。哪个服务最合适？  
A. Amazon RDS for MySQL  
B. Amazon DynamoDB  
C. Amazon Redshift  
D. Amazon Aurora

**答案：B。** DynamoDB 是无服务器 NoSQL，模式灵活，可横向扩展。

**P3.** 选择数据库时，以下哪项是四个主要考虑因素之一？  
A. 可扩展性（Scalability）  
B. IAM 组的数量  
C. S3 桶的大小  
D. VPC 的数量

**答案：A。** 四个因素是：可扩展性、存储需求、数据特征、持久性。

**P4.** 与部署在 EC2 上的数据库相比，下列关于托管数据库（RDS）的说法哪项正确？  
A. 在托管服务中，AWS 负责数据库的补丁。  
B. 在托管服务中，客户负责数据库补丁。  
C. RDS 不需要优化查询。  
D. RDS 不允许加密数据。

**答案：A。** 托管数据库由 AWS 负责数据库补丁，客户仍需优化应用和查询。

**P5.** 以下哪项**不是** Amazon RDS 支持的数据库引擎？  
A. Amazon Aurora MySQL  
B. MariaDB  
C. Microsoft SQL Server  
D. Amazon DynamoDB

**答案：D。** DynamoDB 是 NoSQL，不是 RDS 引擎。

**P6.** RDS 的哪种配置提供同步复制和自动故障转移？  
A. Multi-AZ  
B. Read replica  
C. Single-AZ  
D. Snapshot

**答案：A。** Multi-AZ 使用同步复制，并支持自动 failover。

**P7.** 使用什么功能可以扩展 RDS 的读取能力？  
A. Multi-AZ  
B. Read replicas  
C. Automated backups  
D. KMS

**答案：B。** read replicas 使用异步复制，用于扩展读取。

**P8.** 某应用需要高可用的关系型数据库，初始容量 8 TB，并至少需要 8 个只读副本。哪种方案符合要求？  
A. Amazon DynamoDB  
B. Amazon Neptune  
C. Amazon Aurora  
D. Amazon Redshift

**答案：C。** Aurora 是关系型数据库、具备高可用性，存储可自动扩展，最多支持 15 个 read replicas。

**P9.** 哪个服务位于应用和数据库之间，用于管理连接、改善 failover 并集中管理认证？  
A. Amazon RDS Proxy  
B. AWS DMS  
C. AWS SCT  
D. Amazon S3

**答案：A。** RDS Proxy 提供连接池、更快的 failover，以及 IAM / Secrets Manager。

**P10.** RDS 的哪项功能可以把数据库恢复到某个时间点？  
A. Automated backups  
B. 仅手动快照  
C. Multi-AZ  
D. Read replica

**答案：A。** Automated backups 会做每日快照和事务日志，从而支持 PITR。

**P11.** 哪种备份可以直接共享给另一个 AWS 账户？  
A. Automated backup  
B. Multi-AZ standby  
C. Read replica  
D. Manual snapshot

**答案：D。** 手动快照可以共享；自动备份必须先复制为手动快照。

**P12.** 一个未加密的 RDS 数据库需要一份加密备份。正确流程是什么？  
A. 对数据库做快照，复制快照时启用加密，再用加密快照恢复。  
B. 在实例运行中直接启用加密，不做快照。  
C. 创建 read replica，然后删除原始实例。  
D. 修改 security group。

**答案：A。** 流程为：快照 → 复制时加密 → 恢复。

**P13.** 关于 AWS DMS 的同构迁移（homogeneous migration），下列哪项正确？  
A. 源数据库和目标数据库使用相同引擎；迁移是无服务器的，并使用原生工具。  
B. 源和目标使用不同引擎；必须使用 SCT。  
C. 只能从本地迁移到本地。  
D. 只能在 S3 和 Redshift 之间迁移。

**答案：A。** 同构 = 相同引擎；异构 = 不同引擎。

**P14.** 某公司想把本地部署的 Oracle 数据库迁移到 Aurora MySQL。哪种流程描述了大体步骤？  
A. 只用 AWS DMS。  
B. 只用 AWS SCT。  
C. 用 AWS SCT 转换 schema/代码，再用 AWS DMS 迁移数据。  
D. 只用 AWS Snowball。

**答案：C。** SCT 负责转换 schema 和代码，DMS 负责迁移数据。

**P15.** 哪个服务是完全托管的图数据库，适合推荐引擎和欺诈检测？  
A. Amazon Neptune  
B. Amazon Keyspaces  
C. Amazon Redshift  
D. Amazon QLDB

**答案：A。** Neptune 是图数据库服务。

## 补充题

**E1.** 哪种 Aurora 配置适合负载多变、需要自动扩缩容且不想管理容量的场景？  
A. Aurora Serverless  
B. 固定实例的 Aurora Multi-AZ  
C. 只有 read replicas  
D. 一个规格很大的 provisioned 实例

**答案：A。** Aurora Serverless 会根据需求自动扩缩容。

**E2.** 以下哪项**不是** RDS 的安全最佳实践？  
A. 使用私有 VPC  
B. 使用 security groups  
C. 使用 SSL/TLS  
D. 把数据库密码硬编码在应用代码中

**答案：D。** 密码不应写进代码。

**E3.** 哪种扩展方式通过增加服务器来处理更高负载，且通常不会停机？  
A. 纵向扩展（Vertical）  
B. 横向扩展（Horizontal）  
C. 手动扩展（Manual）  
D. 仅存储扩展

**答案：B。** Horizontal（out）增加节点；Vertical（up）升级单台资源，通常需要停机。

**E4.** 在 DynamoDB 中，哪类键是必须的？  
A. Partition key  
B. Sort key  
C. Foreign key  
D. 只能使用复合键

**答案：A。** Partition key 必须存在；sort key 可选。

**E5.** 哪个服务会维护应用数据变更的不可变、可验证的历史记录？  
A. Amazon QLDB  
B. Amazon Timestream  
C. Amazon Neptune  
D. Amazon MemoryDB

**答案：A。** QLDB 是账本数据库，提供可加密验证的历史记录。

---

## 中英/西语关键词对照（考试识别用）

- 启动许可 = launch permissions
- 块设备映射 = block device mappings
- 根卷 = root volume
- 实例存储 = instance store
- 存储优化型 = storage optimized
- 只读副本 = read replicas / réplicas de lectura
- 自动故障转移 = automatic failover / conmutación por error automática
- 快照 = snapshot / instantánea
- 自动备份 = automated backups
- 手动快照 = manual snapshot
- 加密 = encryption / cifrado
- 可用区 = Availability Zone / Zona de Disponibilidad
- 预签名 URL = presigned URL / URL preasignada
- 分段上传 = multipart upload / carga multiparte
- 删除标记 = delete marker / marcador de eliminación
- 横向扩展 = horizontal scaling / escalado horizontal
- 纵向扩展 = vertical scaling / escalado vertical
- 无服务器 = serverless / sin servidor
- 高可用 = high availability / alta disponibilidad
