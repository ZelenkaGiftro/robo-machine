input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . . .
        . . . . #
        # . . # .
        . # . # .
        . . # . .
        `)
    DriveForward(1)
})
function DriveForward (seconds: number) {
    basic.showLeds(`
        . . . . .
        . . . . #
        # . . # .
        . # . # .
        . . # . .
        `)
    servos.P1.run(50)
    servos.P2.run(-50)
    control.waitMicros(seconds * 1000000)
    servos.P1.stop()
    servos.P2.stop()
}
