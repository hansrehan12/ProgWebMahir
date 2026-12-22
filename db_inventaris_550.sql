-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: db_inventaris_550
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `kategoris_550`
--

/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `kategoris_550` (
  `id_kategori_550` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `kode_kategori_550` varchar(10) NOT NULL,
  `nama_kategori_550` varchar(100) NOT NULL,
  `keterangan_550` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id_kategori_550`),
  UNIQUE KEY `kategoris_550_kode_kategori_550_unique` (`kode_kategori_550`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kategoris_550`
--

LOCK TABLES `kategoris_550` WRITE;
/*!40000 ALTER TABLE `kategoris_550` DISABLE KEYS */;
INSERT INTO `kategoris_550` VALUES (1,'KTG-01','Elektronik','Perangkat elektronik dan aksesori kerja.','2026-12-21 00:15:58','2026-12-21 00:15:58'),(2,'KTG-02','Alat Tulis','Perlengkapan tulis dan administrasi kantor.','2026-12-21 00:15:58','2026-12-21 00:15:58'),(3,'KTG-03','Perlengkapan Kantor','Perabot dan perlengkapan ruang kerja.','2026-12-21 00:15:58','2026-12-21 00:15:58');
/*!40000 ALTER TABLE `kategoris_550` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangs_550`
--

/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `barangs_550` (
  `id_barang_550` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `id_kategori_550` bigint(20) unsigned NOT NULL,
  `kode_barang_550` varchar(20) NOT NULL,
  `nama_barang_550` varchar(150) NOT NULL,
  `harga_550` decimal(12,2) NOT NULL,
  `stok_550` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id_barang_550`),
  UNIQUE KEY `barangs_550_kode_barang_550_unique` (`kode_barang_550`),
  KEY `barangs_550_id_kategori_550_foreign` (`id_kategori_550`),
  CONSTRAINT `barangs_550_id_kategori_550_foreign` FOREIGN KEY (`id_kategori_550`) REFERENCES `kategoris_550` (`id_kategori_550`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangs_550`
--

LOCK TABLES `barangs_550` WRITE;
/*!40000 ALTER TABLE `barangs_550` DISABLE KEYS */;
INSERT INTO `barangs_550` VALUES (1,1,'BRG-001','Mouse Wireless',125000.00,24,'2026-12-21 00:15:58','2026-12-21 00:15:58'),(2,1,'BRG-002','Keyboard Mekanikal',380000.00,12,'2026-12-21 00:15:58','2026-12-21 00:15:58'),(3,2,'BRG-003','Buku Catatan A5',18500.00,48,'2026-12-21 00:15:58','2026-12-21 00:15:58'),(4,2,'BRG-004','Pulpen Gel',8500.00,0,'2026-12-21 00:15:58','2026-12-21 00:15:58'),(5,3,'BRG-005','Rak Dokumen',92000.00,5,'2026-12-21 00:15:58','2026-12-21 00:15:58');
/*!40000 ALTER TABLE `barangs_550` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed
