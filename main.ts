input.onButtonPressed(Button.A, function () {
    for (let index = 0; index <= 5; index++) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        basic.showNumber(5 - index)
    }
    music.play(music.tonePlayable(392, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
    basic.showString("GO")
})
