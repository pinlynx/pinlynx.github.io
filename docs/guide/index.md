# Quickstart

PinLynx lets a Python script on your computer talk to mikroBUS add-ons over USB.
Use your usual editor and Python libraries to read data, send commands, and
automate tests.

!!! note "Development preview"
    PinLynx is not yet available as a product. The steps below assume you
    already have a working PinLynx development setup and a local copy of the SDK.
    The SDK is not published to PyPI.

## Install the SDK

On Windows, open PowerShell in the local Python SDK directory. Use Python 3.9
or newer:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
```

## Check the connection

Connect PinLynx over USB and find its COM port in Device Manager. Replace
`COM7` with that port, save this as `hello_pinlynx.py`, then run
`.\.venv\Scripts\python.exe .\hello_pinlynx.py`.

```python
from pinlynx import PinLynx

with PinLynx.open("COM7") as dev:
    print(dev.info())
    print("I2C addresses:", [hex(address) for address in dev.i2c.scan()])
```

`info()` confirms the connection and returns the firmware revision and UART
counters. `scan()` lists the 7-bit addresses that responded. An empty list means
nothing answered the scan, not that the USB connection failed.

## If something goes wrong

- **Port missing or busy:** check Device Manager and close any serial monitor
  using that port before running the script again.
- **I²C address not found:** check that the connected add-on is ready and that
  you are using its unshifted, 7-bit address.
- **No reply to a command:** reconnect PinLynx and reopen the SDK session.
  Don't automatically repeat a write; it may already have taken effect.

See the [Python API](python-api.md) for examples of each interface and current limits.
