input.onButtonPressed(Button.B, function () {
    music.ringTone(music.beat(BeatFraction.Breve))
    music.play(music.tonePlayable(440, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("E G E G E G E G ", 120), music.PlaybackMode.InBackground)
    music.play(music.stringPlayable("E D E D E D E D ", 120), music.PlaybackMode.InBackground)
    music.play(music.stringPlayable("E F E F E F E F ", 120), music.PlaybackMode.InBackground)
    music.play(music.stringPlayable("E C E C E C E C ", 120), music.PlaybackMode.InBackground)
    music.play(music.createSoundExpression(WaveShape.Noise, 1600, 5000, 255, 232, 2000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
})
for (let index = 0; index < 4; index++) {
    basic.showLeds(`
        . . # . .
        . # . # .
        . # # # .
        . # # # .
        . # . # .
        `)
}
basic.forever(function () {
	
})
