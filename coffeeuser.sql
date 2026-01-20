-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 18, 2024 at 10:26 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `coffeeuser`
--

-- --------------------------------------------------------

--
-- Table structure for table `signinfo`
--

CREATE TABLE `signinfo` (
  `id` int(11) NOT NULL,
  `id_main` varchar(255) NOT NULL,
  `fname` varchar(200) NOT NULL,
  `lname` varchar(200) NOT NULL,
  `mi` varchar(20) NOT NULL,
  `Ename` varchar(200) NOT NULL,
  `user` varchar(200) NOT NULL,
  `pass` varchar(200) NOT NULL,
  `email` varchar(200) NOT NULL,
  `zip` int(20) NOT NULL,
  `Purok` varchar(200) NOT NULL,
  `Barranggay` varchar(200) NOT NULL,
  `CM` varchar(200) NOT NULL,
  `Province` varchar(200) NOT NULL,
  `Country` varchar(200) NOT NULL,
  `sex` varchar(20) NOT NULL,
  `bd` date DEFAULT NULL,
  `sk` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `signinfo`
--

INSERT INTO `signinfo` (`id`, `id_main`, `fname`, `lname`, `mi`, `Ename`, `user`, `pass`, `email`, `zip`, `Purok`, `Barranggay`, `CM`, `Province`, `Country`, `sex`, `bd`, `sk`) VALUES
(49, '1234-5678', 'Joseph', 'Lawrence', 'C', ' ', 'Joseph12345', '$2y$10$WYy2QWgaNeOP0Ir0rKYSA.9ROKPo9FmeZNe/0s4K8HvUuqwS71pMW', 'asdsa@gmail.com', 1234, 'sds', 'ssad', 'asdadsad', 'asdadad', 'sasda', 'Male', '2024-11-29', '12345'),
(50, '1234-1234', 'Joseph', 'Lawrence', 'C', ' ', 'User123', '$2y$10$EszFx11vJY.8KORRdlkksOeMkAFfUxYHXav1beTLQuQhIQ.Jo9Gt2', 'asdasd@gmail.com', 1234, 'pop', 'oo', 'oo', 'oo', 'oo', 'Male', '1994-10-18', ''),
(51, '1111-2222', 'Joseph', 'Joseph', 'C', ' ', '566DAdsa', '$2y$10$h2LLYF4KqgFIbr8urmGv3.0bT08yBPsIeIMt4jFaes/EPJoo5cdg.', 'adsad@gmai/l.com', 1234, 'pokokKOKOk', 'kokoko', 'kokoko', 'adsad@gmai/l.com', 'okok', 'Male', '2003-05-30', ''),
(52, '1223-9999', 'Josep', 'Jaw', 'S', ' ', 'UAhsd8y@1', '$2y$10$V.JL/uG1rU.bJxCanHJvcO1QRUZz.VCQyKH6oY4b45mLfs2p0.6r.', 'ADwa@gmail.com', 1235, 'dad', 'njn', 'njnjn', 'jnjnj', 'njnj', 'Male', '1991-10-18', ''),
(53, '1111-1238', 'Joseph', 'Lawrence', 'C', ' ', 'User12345www', '$2y$10$Edom54PUEnUCvhul1daNNuWGxcBCB.PX5aU4v9WVnqbineDnL7bHe', 'jigdia@gmail.com', 2123, 'adas', 'asdsad', 'ada', 'dsadsa', 'dasdasdas', 'Male', '2002-11-22', '');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `signinfo`
--
ALTER TABLE `signinfo`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `signinfo`
--
ALTER TABLE `signinfo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=54;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
