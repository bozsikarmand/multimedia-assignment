[English](README.md) · **Magyar**

# Armand's Obstacle Course

Kis böngészős játék HTML5-ben, CSS-ben és JavaScriptben, egy egyetemi Multimédia gyakorlat beadandójaként, 2019-ben. A feladat a Starkid's Obstacle Course újraírása volt: legalább három pálya, bónuszelem, az életek (halálok) kezelése és pontszámítás.

Élő változat: <https://obstacle.armands.dev>

## Állapot

Egyetemi beadandó, 2019-ben készült el. Nincs továbbfejlesztve. 2026-ban magyar felületet kapott:
a jobb felső sarokban lévő kapcsolóval lehet nyelvet váltani (alapból a böngésző nyelvét
követi).

## Játékmenet

- A játékos egy narancssárga golyót irányít a pálya bal szélétől a jobb széléig.
- A piros dobozok akadályok, némelyikük mozog. Érintéskor hangeffekt szól, egy halál számítódik, és a figura visszakerül a kezdőpontra.
- A kék dobozok bónuszelemek: begyűjtésükkor csilingelés szól, és nő a dobozszámláló.
- Három pálya van, mindegyik nehezebb az előzőnél. A halál- és a dobozszámláló, valamint az aktuális pálya a játéktér mellett látszik.
- Minden teljesített pálya pontot ad (1337, 1500 és 2000). A végső pontszám az összeg osztva a halálok számával, ahol a játék teljesítése is egynek számít, így kevesebb halál magasabb pontszámot ad.
- A végén a játékos megadja a nevét, és a toplista megmutatja a játékos nevét, a pontszámot és a halálok számát.

A feladat szövegeket (köztük szövegbevitelt a toplistához), animációt, hangeffektet, háttérzenét és egy játékmeneten belüli toplistát is kért; ezek mind megvannak.

## Irányítás

| Bevitel | Művelet |
|---|---|
| W / ↑ | fel |
| S / ↓ | le |
| A / ← | balra |
| D / → | jobbra |
| Bal egérgomb | a pálya indítása |

## Helyi futtatás

Nincs build-lépés, csomagkezelő és tesztkészlet. A mappát bármilyen statikus szerverrel ki kell szolgálni, és megnyitni az `index.html`-t, például:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

A böngészők a főmenü zenéjét felhasználói művelet előtt letilthatják.

## Könyvtárszerkezet

```
index.html                       főmenü
game/view/brief/                 eligazító oldal (cél és irányítás)
game/view/action/                a játékoldal a vászonnal (canvas)
game/view/score/                 névbevitel és toplista
game/controller/controller_game.js   játéklogika: pályák, mozgás, ütközések, pontozás (canvas 2D)
game/controller/controller_score.js  toplista; az oldalak közötti adatátadás localStorage-ben
assets/images/                   grafikák (PNG, GIMP .xcf és SVG forrásokkal)
assets/sounds/                   zene és hangeffektek
assets/js/jquery.min.js          jQuery (a feladat megengedte)
assets/js/i18n.js                angol és magyar szövegek, nyelvváltó
assets/css/style.css             stílus
```

## Közreműködők

- Zene: Rolemusic, „Shipwreck In The Pacific Ocean”, „He Plays Me The Best Rhythms”, „Beach Wedding Dance” és „The Pirate And The Dancer”, a [The Pirate And The Dancer](https://freemusicarchive.org/music/Rolemusic/The_Pirate_And_The_Dancer) albumról (Free Music Archive). Licenc: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A fájlok változatlanok.
- Hangeffekt: JustInvoke, [„Success Jingle”](https://freesound.org/s/446111/) (Freesound). Licenc: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Változatlan.
- Hangeffekt: adcbicycle, „17” (Freesound), CC0.
- A játék ugyanezt a forrásmegjelölést mutatja a főmenü alján.
- A játékosfigura és a többi grafika saját munka.

## Licenc

Nincs licencfájl. Minden jog fenntartva. A külső zenék, hangok és a jQuery megtartják saját licencüket.

## Szerző

Bozsik Armand Viktor
