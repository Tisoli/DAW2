# Predicción — Examen Módulos 5 y 6 (AulaVirtual 2dawcloud)

> Basado en el patrón real del **Examen Módulo 2,3 y 4** de tu AulaVirtual y en la lista de temas que dio el profesor.

## 1. Lo que encontré en el AulaVirtual

- Curso: **DAW2 - MAÑANA - Arquitecturas en la nube**  
  `https://aulavirtual32.educa.madrid.org/ies.tiernogalvan.madrid/course/view.php?id=1164`
- Examen revisado: **Examen Módulo 2,3 y 4**  
  `https://aulavirtual32.educa.madrid.org/ies.tiernogalvan.madrid/mod/quiz/view.php?id=94296`
- En la sección **EXÁMENES** el único cuestionario visible es ese.
- Las secciones **Módulo 5 Computación - EC2** y **Módulo 6: incorporación de una capa de base de datos** aparecen como **ocultas / No disponible** para el alumno.
- Por tanto, el examen de Módulos 5 y 6 **no está publicado todavía** (al menos no es accesible desde tu cuenta). No se pueden “sacar” las preguntas reales del AulaVirtual por ahora.

## 2. Patrón del examen Módulo 2,3 y 4

El examen tiene **30 preguntas**. Por contenido se pueden agrupar en **10 por módulo**, todas de respuesta única (4 opciones, una correcta):

| Módulo | Preguntas del examen | Nº |
|---|---|---:|
| Módulo 2 — Cloud Architecting | 3, 4, 8, 9, 12, 17, 22, 23, 24, 29 | 10 |
| Módulo 3 — Seguridad / IAM | 5, 6, 7, 10, 19, 20, 21, 26, 27, 28 | 10 |
| Módulo 4 — Almacenamiento / S3 | 1, 2, 11, 13, 14, 15, 16, 18, 25, 30 | 10 |

### Estilo de las preguntas

- Español, pregunta directa, sin escenarios largos.
- Una opción correcta, normalmente la más desarrollada.
- Distractores claros y a veces absurdos.
- Se preguntan **definiciones, límites, características, “cuál NO”, casos de uso y servicios**.
- Algunas preguntas calcan ejemplos de la documentación oficial de AWS:
  - cambio de instance type con AMIs EBS-backed + instance-store-backed;
  - política IAM con `Effect: Deny`, `ec2:RunInstances` y `StringNotEquals`;
  - “Principal” obligatorio en resource-based policies;
  - default deny de IAM;
  - delete marker / 404 en S3 con versionado;
  - 5 TB máximo por objeto y multipart upload;
  - shared responsibility: parches del sistema operativo son del cliente.
- **No** aparecen preguntas de laboratorio, consola ni comandos.
- El formato de revisión (“Se puntúa…”, “Retroalimentación: La respuesta correcta es…”) es el Moodle de tu centro.

## 3. ¿Las preguntas son de alguna web pública?

**No encontré el examen completo publicado.** Busqué fragmentos exactos en Google/Bing, Quizlet, Docsity, Stuvia, Studocu, etc.:

- No hay coincidencia del examen de 30 preguntas.
- Los knowledge checks oficiales de versiones anteriores que encontré en Quizlet/Docsity son **otra versión y otra redacción**; no coinciden literalmente.
- Hay solapamiento de **conceptos** con la documentación oficial de AWS (S3 versioning, IAM, Well-Architected, EC2, RDS…), pero no con un banco de preguntas público idéntico.

**Conclusión más probable:** el profesor generó el examen con un modelo de IA o lo redactó a partir de la documentación/curso, y después lo importó a Moodle. Algunas preguntas están inspiradas en ejemplos oficiales. No es una copia de un test publicado.

Por eso, para Módulos 5 y 6 lo más útil es **predecir preguntas con el mismo estilo**: definiciones, límites, “cuál NO”, comparaciones y casos de uso.

---

## 4. Predicción Módulo 5 — 15 preguntas núcleo + 5 extra

### Núcleo (alta probabilidad)

**P1.** ¿Qué servicio debe elegir una empresa que necesita control completo del sistema operativo y del tipo de procesador, y ejecutar casi cualquier tipo de carga de trabajo?  
a. AWS Lambda  
b. Amazon EC2  
c. AWS Elastic Beanstalk  
d. Amazon Lightsail

**Respuesta: b.** EC2 es IaaS y permite control total de la instancia.

**P2.** ¿Cuál afirmación describe mejor la diferencia entre las categorías de cómputo?  
a. Las VM, contenedores y VPS ofrecen mayor control y personalización; PaaS y serverless priorizan despliegue rápido y menor administración.  
b. PaaS y serverless ofrecen más control de infraestructura que EC2.  
c. Amazon EC2 es un servicio serverless.  
d. Amazon Lightsail es un servicio de funciones serverless.

**Respuesta: a.** Es la diferencia entre control de infraestructura y velocidad de despliegue.

**P3.** ¿Qué tres elementos proporciona una AMI al lanzar una instancia?  
a. Instance type, key pair y security group  
b. Root volume template, launch permissions y block device mappings  
c. VPC, subnet y route table  
d. IAM role, user data y metadata

**Respuesta: b.** Una AMI contiene la plantilla del root volume, permisos de lanzamiento y asignaciones de dispositivos.

**P4.** ¿Cuál NO es un beneficio de usar AMIs?  
a. Repeatability  
b. Reusability  
c. Recoverability  
d. Actualizar automáticamente las instancias que ya están en ejecución

**Respuesta: d.** La AMI no parchea instancias en ejecución; hay que actualizar y crear una nueva AMI.

**P5.** Un administrador debe cambiar el tipo de instancia de varias instancias lanzadas con una mezcla de AMIs respaldadas por EBS y AMIs respaldadas por instance store. ¿Qué método es válido?  
a. Detener todas las instancias y cambiar el tipo de todas.  
b. Detener solo las respaldadas por EBS, cambiar su tipo y volver a iniciarlas.  
c. Cambiar el tipo mientras las instancias están en ejecución.  
d. Recrear todas las instancias desde las AMIs originales sin detenerlas.

**Respuesta: b.** Las EBS-backed se pueden detener y cambiar de tipo; las instance-store-backed no se pueden detener ni cambiar de tipo.

**P6.** ¿Qué opción describe Amazon EBS?  
a. Almacenamiento local temporal que se pierde al detener la instancia.  
b. Almacenamiento de bloques persistente, adjunto por red, disponible dentro de una AZ y con soporte de snapshots.  
c. Sistema de archivos compartido entre varias instancias Linux.  
d. Sistema de archivos compartido para Windows con SMB.

**Respuesta: b.** EBS es block storage persistente; las opciones a/c/d son instance store, EFS y FSx.

**P7.** Dos instancias Linux en Availability Zones distintas deben acceder simultáneamente al mismo sistema de archivos. ¿Qué servicio deben usar?  
a. Amazon EBS  
b. Instance store  
c. Amazon EFS  
d. Amazon FSx for Windows File Server

**Respuesta: c.** EFS es un sistema de archivos compartido para Linux, con mount targets por AZ.

**P8.** En el nombre **c7gn.xlarge**, ¿qué indican el **7** y la **g**?  
a. 7 = generación; g = Graviton  
b. 7 = tamaño; g = GPU  
c. 7 = familia; g = optimizado para EBS  
d. 7 = generación; g = general purpose

**Respuesta: a.** 7 es la séptima generación; g indica procesador AWS Graviton.

**P9.** ¿Qué familia de instancias es más adecuada para una base de datos transaccional con muchas operaciones de E/S aleatorias?  
a. General purpose (M/T)  
b. Memory optimized (R/X)  
c. Storage optimized (I/D/H)  
d. Accelerated computing (P/G)

**Respuesta: c.** Storage optimized está pensada para cargas con muchas IOPS y acceso aleatorio a datos.

**P10.** ¿Cuál es una característica del user data de una instancia EC2?  
a. Se ejecuta al lanzar la instancia, normalmente solo en el primer arranque.  
b. Se ejecuta cada vez que la instancia se detiene.  
c. Solo se puede usar en instancias Windows.  
d. Reemplaza al security group.

**Respuesta: a.** User data ejecuta un script de inicialización en el primer arranque; se puede usar en Linux y Windows.

**P11.** Una aplicación necesita el MAC address de cada instancia que lanza un Auto Scaling group. ¿Qué debe usar?  
a. Una Elastic IP  
b. User data que consulte los instance metadata  
c. Un security group  
d. Una launch permission de la AMI

**Respuesta: b.** Desde la instancia se consulta `169.254.169.254/latest/meta-data/`; user data puede leerlo al arrancar.

**P12.** Una carga de trabajo funcionará al menos un año en la misma Región. Es estable, pero ocasionalmente necesita un tamaño mayor dentro de la misma familia. ¿Qué opción ofrece el menor costo?  
a. Dedicated Hosts  
b. Compute Savings Plans  
c. EC2 Instance Savings Plans  
d. On-Demand Instances

**Respuesta: c.** EC2 Instance Savings Plans permite cambiar el tamaño dentro de la familia en la misma Región.

**P13.** Una empresa necesita garantizar capacidad On-Demand en una Availability Zone específica. ¿Qué debe usar?  
a. Savings Plans  
b. Reserved Instances  
c. Spot Instances  
d. On-Demand Capacity Reservations

**Respuesta: d.** ODCR garantiza capacidad en una AZ concreta; Reserved/Savings Plans son principalmente un compromiso de precio.

**P14.** ¿A qué pilar del AWS Well-Architected corresponde la práctica “Automatizar la protección del cómputo”?  
a. Operational Excellence  
b. Security  
c. Performance Efficiency  
d. Sustainability

**Respuesta: b.** Automatizar la protección de cómputo es una práctica del pilar Security.

**P15.** ¿Qué servicio recomienda tipos y tamaños de instancia óptimos para instancias EC2 existentes?  
a. AWS Cost Explorer  
b. AWS Compute Optimizer  
c. Amazon CloudWatch  
d. AWS Config

**Respuesta: b.** Compute Optimizer analiza utilización y recomienda type/size.

### Extra M5 (cobertura)

**E1.** ¿Qué tipo de volumen EBS está orientado al rendimiento (throughput) para big data y NO puede ser volumen de arranque?  
a. gp2  
b. io1  
c. st1  
d. sc1

**Respuesta: c.** st1 es Throughput Optimized HDD; no puede ser boot volume.

**E2.** ¿Qué ventaja ofrece Amazon EFS frente a Amazon EBS?  
a. Se puede montar simultáneamente en varias instancias Linux.  
b. Solo funciona en Windows.  
c. Es almacenamiento temporal local.  
d. No puede escalar automáticamente.

**Respuesta: a.** EFS es un sistema de archivos compartido; EBS se adjunta a una instancia.

**E3.** ¿Qué tipo de virtualización de AMI se recomienda para mejor rendimiento?  
a. HVM  
b. PV  
c. SMB  
d. NFS

**Respuesta: a.** HVM es la opción recomendada por rendimiento.

**E4.** ¿Qué origen de AMI NO está verificado por AWS?  
a. Quick Start  
b. My AMIs  
c. AWS Marketplace  
d. Community AMIs

**Respuesta: d.** Community AMIs son compartidas por terceros y no están validadas por AWS.

**E5.** ¿Qué servicio ofrece un VPS sencillo, con precio mensual bajo y predecible, para un pequeño sitio web?  
a. Amazon EC2  
b. Amazon Lightsail  
c. AWS Fargate  
d. AWS Lambda

**Respuesta: b.** Lightsail está orientado a proyectos sencillos con precio predecible.

---

## 5. Predicción Módulo 6 — 15 preguntas núcleo + 5 extra

### Núcleo (alta probabilidad)

**P1.** ¿Qué característica describe mejor a una base de datos relacional?  
a. Esquema estricto, datos en tablas, SQL y transacciones ACID.  
b. Esquema flexible y modelo key-value.  
c. Modelo de grafos con nodos y aristas.  
d. Solo almacenamiento en memoria.

**Respuesta: a.** Las relacionales usan tablas, esquema estricto, SQL y ACID.

**P2.** Una empresa necesita una base de datos NoSQL para millones de usuarios, con atributos de elementos impredecibles y escalado horizontal. ¿Qué servicio es el mejor?  
a. Amazon RDS for MySQL  
b. Amazon DynamoDB  
c. Amazon Redshift  
d. Amazon Aurora

**Respuesta: b.** DynamoDB es serverless NoSQL, flexible y escala horizontalmente.

**P3.** ¿Cuál es uno de los cuatro aspectos principales a considerar al seleccionar una base de datos?  
a. La escalabilidad  
b. El número de grupos de IAM  
c. El tamaño de un bucket S3  
d. La cantidad de VPC

**Respuesta: a.** Los cuatro son: escalabilidad, requisitos de almacenamiento, características de los datos y durabilidad.

**P4.** ¿Qué afirmación compara correctamente una base de datos gestionada en RDS con una base de datos en EC2?  
a. En el servicio gestionado, AWS gestiona los parches de la base de datos.  
b. En el servicio gestionado, el cliente debe aplicar los parches de la base de datos.  
c. RDS elimina la necesidad de optimizar consultas.  
d. RDS no permite cifrar los datos.

**Respuesta: a.** AWS se encarga de los parches de la base de datos en el servicio gestionado; el cliente sigue optimizando la aplicación.

**P5.** ¿Cuál NO es un motor compatible con Amazon RDS?  
a. Amazon Aurora MySQL  
b. MariaDB  
c. Microsoft SQL Server  
d. Amazon DynamoDB

**Respuesta: d.** DynamoDB es NoSQL y no es un motor de RDS.

**P6.** ¿Qué configuración de RDS ofrece replicación síncrona y failover automático?  
a. Multi-AZ  
b. Read replica  
c. Single-AZ  
d. Snapshot

**Respuesta: a.** Multi-AZ replica de forma síncrona y ofrece failover automático.

**P7.** ¿Qué función se utiliza para escalar las lecturas de una base de datos RDS?  
a. Multi-AZ  
b. Read replicas  
c. Automated backups  
d. KMS

**Respuesta: b.** Las read replicas replican de forma asíncrona y sirven para escalar lecturas.

**P8.** Una aplicación necesita una base de datos relacional altamente disponible, con 8 TB iniciales y al menos 8 réplicas de lectura. ¿Qué opción cumple?  
a. Amazon DynamoDB  
b. Amazon Neptune  
c. Amazon Aurora  
d. Amazon Redshift

**Respuesta: c.** Aurora es relacional, altamente disponible, con almacenamiento autoescalable y hasta 15 read replicas.

**P9.** ¿Qué servicio se coloca entre la aplicación y la base de datos para gestionar conexiones, mejorar el failover y centralizar la autenticación?  
a. Amazon RDS Proxy  
b. AWS DMS  
c. AWS SCT  
d. Amazon S3

**Respuesta: a.** RDS Proxy ofrece connection pooling, failover más rápido e IAM/Secrets Manager.

**P10.** ¿Qué función de RDS permite restaurar la base de datos a un punto específico en el tiempo?  
a. Automated backups  
b. Solo un snapshot manual  
c. Multi-AZ  
d. Read replica

**Respuesta: a.** Automated backups captura snapshot diario y transaction logs para PITR.

**P11.** ¿Qué tipo de copia de seguridad se puede compartir directamente con otra cuenta de AWS?  
a. Automated backup  
b. Multi-AZ standby  
c. Read replica  
d. Manual snapshot

**Respuesta: d.** El manual snapshot se puede compartir; el automated backup se debe copiar primero a un snapshot manual.

**P12.** Una base de datos RDS no cifrada necesita una copia de seguridad cifrada. ¿Cuál es el procedimiento correcto?  
a. Tomar un snapshot, copiarlo con el cifrado habilitado y restaurar desde la copia cifrada.  
b. Activar el cifrado en la instancia mientras está en ejecución, sin snapshot.  
c. Crear una read replica y eliminar la original.  
d. Cambiar el security group.

**Respuesta: a.** Snapshot → copy con cifrado → restore.

**P13.** ¿Qué opción describe una migración homogénea con AWS DMS?  
a. Mismo motor de base de datos; migración serverless con herramientas nativas.  
b. Motores distintos; requiere SCT.  
c. Solo de on-premises a on-premises.  
d. Solo de S3 a Redshift.

**Respuesta: a.** Homogénea = mismo motor; heterogénea = motores distintos.

**P14.** Una empresa quiere migrar una base de datos Oracle on-premises a Aurora MySQL. ¿Qué proceso describe los pasos de alto nivel?  
a. Solo AWS DMS.  
b. Solo AWS SCT.  
c. AWS SCT para convertir esquema/código y luego AWS DMS para migrar los datos.  
d. Solo AWS Snowball.

**Respuesta: c.** SCT convierte schema/code; DMS migra los datos.

**P15.** ¿Qué servicio es una base de datos de grafos totalmente gestionada, adecuada para motores de recomendación y detección de fraude?  
a. Amazon Neptune  
b. Amazon Keyspaces  
c. Amazon Redshift  
d. Amazon QLDB

**Respuesta: a.** Neptune es el servicio de base de datos de grafos.

### Extra M6 (cobertura)

**E1.** ¿Qué configuración de Aurora es adecuada para cargas variables y escalado automático sin administrar capacidad?  
a. Aurora Serverless  
b. Aurora Multi-AZ con instancia fija  
c. Solo read replicas  
d. Una instancia provisionada grande

**Respuesta: a.** Aurora Serverless escala automáticamente según la demanda.

**E2.** ¿Cuál NO es una práctica de seguridad para RDS?  
a. Usar una VPC privada  
b. Usar security groups  
c. Usar SSL/TLS  
d. Incrustar las contraseñas en el código de la aplicación

**Respuesta: d.** Las contraseñas no deben estar en el código.

**E3.** ¿Qué tipo de escalado añade más servidores para manejar más carga, normalmente sin downtime?  
a. Vertical  
b. Horizontal  
c. Manual  
d. Solo de almacenamiento

**Respuesta: b.** Horizontal (out) añade nodos; vertical (up) aumenta recursos de un nodo y suele requerir downtime.

**E4.** En DynamoDB, ¿qué clave es obligatoria?  
a. Partition key  
b. Sort key  
c. Foreign key  
d. Solo una clave compuesta

**Respuesta: a.** Partition key es obligatoria; sort key es opcional.

**E5.** ¿Qué servicio mantiene un historial inmutable y verificable de los cambios de la aplicación?  
a. Amazon QLDB  
b. Amazon Timestream  
c. Amazon Neptune  
d. Amazon MemoryDB

**Respuesta: a.** QLDB es la base de datos ledger con historial criptográficamente verificable.

---

## 6. Temas oficiales que probablemente inspiren preguntas

Los knowledge checks oficiales de versiones anteriores (visibles en Quizlet/Docsity) incluyen variantes de estos temas, muy alineados con la lista del profesor:

- Beneficios de AMI: repeatability, reusability, recoverability; uso como backup y para compartir una solución empaquetada.
- Cambiar instance type cuando hay una mezcla de AMIs EBS-backed e instance-store-backed.
- Ventajas de EFS frente a EBS: acceso compartido, escalado automático, alta disponibilidad.
- Comparar base de datos gestionada con base de datos en EC2: AWS gestiona los parches de la base de datos.
- Buenos casos de uso de DynamoDB: arquitecturas serverless, datos con atributos impredecibles, key-value/document.
- Seguridad en RDS: VPC, security groups, cifrado; no incrustar credenciales.
- Migración Oracle → Aurora MySQL: SCT para convertir, DMS para migrar.
- SCT en migraciones heterogéneas con Snowball Edge y DMS: se usa para convertir esquema y código.

Estas preguntas suelen ser multiselección en el knowledge check original, pero el profesor puede haberlas convertido a respuesta única.

## 7. Conclusión para estudiar

1. **El examen M5/M6 aún no está publicado en tu AulaVirtual**; las secciones están ocultas.
2. **No encontré el examen en una web pública**. Lo más probable es que sea generado por el profesor/IA a partir del curso y de la documentación oficial.
3. El patrón es **10 preguntas por módulo**, directas, en español, sin laboratorio.
4. Para M5, enfócate en: EC2/IaaS, AMI, EBS/instance store/EFS, instance types, user data/metadata, Savings Plans/Capacity Reservations, Well-Architected y Compute Optimizer.
5. Para M6, enfócate en: relacional vs NoSQL, DynamoDB, RDS/Aurora, Multi-AZ vs read replicas, RDS Proxy, backups/encryption, SCT/DMS, base de datos de grafos y Serverless.

---

### Fuentes consultadas

- Tu AulaVirtual: [Curso 2dawcloud](https://aulavirtual32.educa.madrid.org/ies.tiernogalvan.madrid/course/view.php?id=1164)
- Tu examen: [Examen Módulo 2,3 y 4](https://aulavirtual32.educa.madrid.org/ies.tiernogalvan.madrid/mod/quiz/view.php?id=94296)
- Knowledge check oficial antiguo de compute: [Quizlet — Module 4 Knowledge Check](https://quizlet.com/790881104/aws-academy-cloud-architecting-2606-module-4-knowledge-check-flash-cards/)
- Knowledge check oficial antiguo de database: [Quizlet — Module 5 Knowledge Check](https://quizlet.com/nz/594425754/aws-academy-cloud-architecting-2606-module-5-knowledge-check-flash-cards/)
- Documentación oficial de AWS (S3 versioning, IAM policy evaluation, RDS, DMS, EC2).
