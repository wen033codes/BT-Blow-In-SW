bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(5000)
    basic.clearScreen()
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
    basic.pause(5000)
    basic.clearScreen()
})
let valor: number = 0
HX711.SetPIN_DOUT(DigitalPin.P1)
HX711.SetPIN_SCK(DigitalPin.P2)
HX711.begin()
serial.setBaudRate(BaudRate.BaudRate115200)
let inidata = HX711.read()
keyboard.startKeyboardService()
basic.showIcon(IconNames.Heart)
basic.pause(5000)
basic.clearScreen()
basic.forever(function () {
    valor = Math.round(Math.map(HX711.read() - inidata, -160000000, 160000000, -1000, 1000))
    serial.writeString("One Reading: ")
    serial.writeNumber(valor)
    serial.writeLine("" + (0))
    if (valor > 100) {
        keyboard.sendString(keyboard.keys(keyboard._Key.tab))
        basic.showLeds(`
            . # . . #
            . . # . #
            # # # # #
            . . # . #
            . # . . #
            `)
    } else if (valor < -10) {
        keyboard.sendString(keyboard.keys(keyboard._Key.enter))
        basic.showLeds(`
            . . # . #
            . # . . #
            # # # # #
            . # . . .
            . . # . .
            `)
    } else {
        basic.clearScreen()
    }
    basic.pause(200)
})
