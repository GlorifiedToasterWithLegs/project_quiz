-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2026. Ápr 22. 15:55
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `quizdb`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `scores`
--

CREATE TABLE `scores` (
  `id` int(11) NOT NULL,
  `mode` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `score` int(11) DEFAULT NULL,
  `difficulty` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `scores`
--

INSERT INTO `scores` (`id`, `mode`, `name`, `score`, `difficulty`) VALUES
(1, 'random', 'Cletus', 16, 1),
(2, 'random', 'Heindrick', 8, 2),
(3, 'random', 'Eustace', 6, 2),
(4, 'timed', 'Nicholas', 32, 3),
(5, 'random', 'Warden', 18, 1),
(6, 'random', 'Maryanna', 35, 3),
(7, 'random', 'Erhart', 39, 1),
(8, 'timed', 'Andre', 19, 2),
(9, 'timed', 'Charlotte', 32, 2),
(10, 'timed', 'Florida', 6, 2),
(11, 'timed', 'Piper', 35, 3),
(12, 'timed', 'Sondra', 10, 3),
(13, 'timed', 'Von', 5, 3),
(14, 'timed', 'Adrien', 37, 2),
(15, 'timed', 'Erhart', 32, 3),
(16, 'timed', 'Karalee', 34, 3),
(17, 'timed', 'Fey', 8, 2),
(18, 'random', 'Eustace', 35, 3),
(19, 'timed', 'Cosette', 15, 2),
(20, 'timed', 'Stefania', 39, 2),
(21, 'timed', 'Filippa', 34, 2),
(22, 'random', 'Hesther', 35, 3),
(23, 'timed', 'Imogene', 32, 2),
(24, 'random', 'Gilemette', 38, 2),
(25, 'random', 'Erinn', 21, 2),
(26, 'timed', 'Davy', 29, 2),
(27, 'random', 'Ulick', 27, 2),
(28, 'random', 'Lazare', 31, 2),
(29, 'timed', 'Booth', 30, 2),
(30, 'timed', 'Imogene', 14, 3),
(31, 'random', 'Renato', 39, 2),
(32, 'random', 'Costa', 17, 2),
(33, 'random', 'Seth', 9, 3),
(34, 'timed', 'Jillana', 7, 2),
(35, 'timed', 'Hesther', 38, 2),
(36, 'random', 'Lucille', 26, 2),
(37, 'timed', 'Itch', 27, 2),
(38, 'timed', 'Guinevere', 8, 2),
(39, 'timed', 'Lyon', 20, 2),
(40, 'random', 'Jim', 8, 2),
(41, 'random', 'Lazare', 39, 2),
(42, 'random', 'Bertrand', 10, 2),
(43, 'random', 'Eugene', 29, 2),
(44, 'timed', 'Ashil', 32, 2),
(45, 'timed', 'Aleen', 11, 2),
(46, 'timed', 'Marinna', 25, 1),
(47, 'timed', 'Alia', 32, 3),
(48, 'timed', 'Franzen', 33, 2),
(49, 'timed', 'Erinn', 13, 2),
(50, 'random', 'Denis', 26, 3);

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `scores`
--
ALTER TABLE `scores`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `scores`
--
ALTER TABLE `scores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
