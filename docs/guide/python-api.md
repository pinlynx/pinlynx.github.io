# Python API

The examples below use `dev` from `with PinLynx.open("COM7") as dev:`.
See the [quickstart](index.md) for installation and the first connection.

## I²C

Use `scan()` to find responding addresses, `write()` and `read()` for separate
transactions, or `write_read()` to read a register using a repeated START.
Replace the example address and register with values from your add-on's docs.

```python
data = dev.i2c.write_read(0x48, b"\x00", 2)
print(data.hex())
```

Addresses are unshifted 7-bit values (`0x08` to `0x77`). Separate reads and
writes carry up to 57 bytes each. A combined transaction allows up to 56 write
bytes and 57 read bytes. The default is 100 kHz; `set_frequency(khz)` also
accepts 400 or 1000 if your setup supports it.

## SPI

`configure()` selects a mode (0 to 3) and returns the clock it can provide
without exceeding your requested maximum. `transfer()` returns one received
byte for every byte sent and controls chip select automatically by default.

```python
# Example command and reply for an SPI device; check its docs first.
clock = dev.spi.configure(mode=0, max_hz=1_500_000)
reply = dev.spi.transfer(b"\x9f\x00\x00\x00")
print(clock, reply.hex())
```

Use `hold_cs=True` to keep chip select active for the next transfer, or
`manual_cs=True` to leave it under your control. Each call carries up to
56 bytes. The selected SPI clock isn't the USB transfer rate; bulk transfers
are not available in this preview.

## UART

`dev.uart` is a pySerial connection. It opens at 115200 baud, 8N1; set its
baud rate and format to match the device you're talking to. You can read UART in a
background thread while the main script performs I²C transactions, without
switching modes.

```python
dev.uart.baudrate = 115200
line = dev.uart.readline()  # bytes; may be empty on timeout
```

## GPIO, PWM and ADC

| Task | Example | What it does |
|---|---|---|
| Read a digital input | `dev.gpio.read("INT")` | Returns `True` for high, `False` for low. Omit the name for a dictionary of levels. |
| Configure and write an output | `dev.gpio.configure("RST", "output", True)` then `dev.gpio.write("RST", False)` | Starts high and then drives low. |
| Generate PWM | `dev.pwm.set(1000, 0.25)` | Requests 1 kHz at 25% duty and returns the actual frequency. Call `dev.pwm.stop()` to stop and drive low. |
| Read an analog value | `dev.adc.read()` | Returns `raw` (12-bit), `mv` (input millivolts), and `vdda_mv` (reference supply millivolts). |

Configuring `PWM` as GPIO stops PWM. Reading the ADC switches `AN` to analog
input, so it is no longer a digital output.
