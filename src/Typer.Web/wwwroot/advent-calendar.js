window.adventPlayMusic = async function () {
    const audio = document.getElementById('advent-music-player');
    if (!audio) return false;

    try {
        await audio.play();
        return true;
    } catch (error) {
        console.warn('Nie udało się uruchomić audio:', error);
        return false;
    }
};
