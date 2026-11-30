SZKANDER EVENT MANAGEMENT – WINDOWS 10/11 PORTABLE

Ez a ZIP a Windowsra készülő, egyesületfüggetlen program forráscsomagja. A felület HTML-alapú, de az adatmentést már nem a böngésző localStorage tárhelye végzi.

ADATMENTÉS
- A program az adatokat a Szkander_Event_Management_Adatok/versenyadatok.json fájlba írja.
- Minden mentés előtt az előző adatfájlról .bak biztonsági másolat készül.
- A programban a Biztonsági mentés gomb külön JSON-fájlba exportálja az adatbázist.
- Az adatfájl az EXE mellett található adatmappába kerül; ha az nem írható, a Dokumentumok mappába ment.
- Az EXE és az adatmappa együtt mozgatható. Egyszerre csak egy gépen használd ugyanazt az adatmappát.

WINDOWS EXE KÉSZÍTÉSE
1. Csomagold ki a ZIP-et Windows 10/11 gépen.
2. Telepítsd a Node.js LTS verzióját: https://nodejs.org
3. Kattints duplán az EXE_KESZITESE_WINDOWS.bat fájlra.
4. Az első buildhez internetkapcsolat szükséges a fejlesztői csomagok letöltéséhez.
5. A hordozható EXE a dist mappába kerül.

GITHUBOS BUILD
A .github/workflows/build-windows.yml munkafolyamat GitHub Actions alatt Windows gépen fordítja le az EXE-t. Feltöltés után a repository Actions lapján indítsd el a „Build Windows portable EXE” folyamatot. A sikeres futás végén töltsd le az artifactot.

FONTOS – TESZTELÉSI ÁLLAPOT
A helyi mentési réteg át lett kötve Electronon keresztüli fájlmentésre, a mentés atomikus fájlcserét és .bak előzményt használ. A JavaScript szintaktikai ellenőrzése sikeres. Ebben a környezetben Windows EXE-fordítást és valódi Windowsos, többmonitoros végponttól végpontig tesztet nem tudtam futtatni. Ezért ezt még próbaverziós csomagnak tekintsd. A régi programot és a régi mentéseket tartsd meg, amíg az új változatot ellenőrizted.
