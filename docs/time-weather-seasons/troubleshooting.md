---
layout: guide
title: "Troubleshooting · Time, Weather & Seasons System"
nav: Troubleshooting
order: 7
permalink: /docs/time-weather-seasons/troubleshooting/
description: "Fixes for the usual problems with Time, Weather & Seasons System: two suns or a white sky, nights too dark or bright, rain indoors, ground that doesn't wet, snow that doesn't settle, events that don't fire, clients, packaging and cost."
---

# Troubleshooting

Start with `TWS.Panel` in the console. Check the time, weather, ground,
temperature and shelter readings before changing a material or profile.

## The plugin isn't in the Plugins window

It isn't installed to that engine version. In the Epic Games Launcher's **Fab Library**, click
**Install to Engine** for the version your project uses, then restart the editor.

## There are two suns, or the sky is white or washed out

The level's own sun, sky light, atmosphere, fog or clouds are still there beside the sky's. Delete
them, or name the ones to keep in the sky's **Keep the Level's** section
([How-tos](how-to.md#keep-your-own-lights-and-fog)). The sky takes the place of a
**Directional Light**, **Sky Light**, **Sky Atmosphere**, **Exponential Height Fog** and
**Volumetric Cloud**.

## Nights are too dark, or days too bright

- **A post process volume decides the exposure.** An unbound post process volume at a priority
  over `-1` overrides the sky's. Untick its exposure settings, or lower its priority.
- **The look is set that way.** Each phase of the sky's **Look** has its own **Exposure** and
  **White Balance**: duplicate `DA_TWS_Look` and raise **Night**'s exposure value for a darker night,
  lower it for a brighter one.
- **Drive Exposure is off** on the sky, so your project's auto exposure brightens the night to a
  day.

## Rain falls inside a building

Check **Is Sheltered** at the character. It tests collision up to 50 m
above the point. Check the roof’s collision settings and height.

If the reading is correct but you see drops, check the roof from above.
The sky uses a separate capture around the camera. **Shelter Area**
controls its width, and **Shelter Refresh** controls how far the camera
moves before the next capture. A roof above the capture or one missing
from the view can let drops through. For a cave or an open entrance use
a **Time Weather Zone** with **Stops Rain And Snow**.

## The ground doesn't get wet, or snow doesn't show

The plugin sets the ground's numbers; your materials show them only through `MF_TWS_Ground`
([How-tos](how-to.md#make-your-materials-wet-and-snowy)). `TWS.Panel` says whether the numbers
rise.

## Snow falls but doesn't settle

Check **Snow Settles Below** in the profile (1.5 °C by default). Snow cover
uses the world weather and temperature at **Sea Level Z**. The temperature on
`TWS.Panel` is local. A cold mountaintop or a zone can give you falling snow
while the ground stays too warm for it to settle.

## An event didn't fire for the hours I moved past

**Set Time Of Day**, **Set Date**, **Set Season** and loading a state
jump to the destination time. Use **Skip To** or **Skip Hours** when
you need the intervening hour events. Refresh displays on **On Time Set**
after a jump. In co-op, count elapsed hours on the server.

## Changing the time or weather does nothing on a client

Changes are the server's; on a client they do nothing. Send the change to the server first with a
**Run on Server** event on something the client owns, such as its player controller.

## The weather keeps changing after I set it

**Set Weather** with **Hold Hours** over `0` holds it only that long, then the forecast picks
again. Use `0` to hold it for good, or call **Set Forecast** with `false`.

## Get Forecast returns an empty list

Check that **Count** is positive and **Set Forecast** is on. A **Set
Weather** call with zero **Hold Hours** turns the forecast off.

## It's slower than I'd like

Lower **Rain Drops**, **Snow Flakes** and **Splashes** or increase **Sun
Step** to update shadows less often. Lower material quality reduces
cloud detail. Effects quality controls precipitation density.

The original town benchmark measured median GPU frame time for the
whole scene in a UE 5.6 packaged Development build at 1080p on an
RTX 4060. Each run covered 900 frames.

| Scene | Median GPU time |
|---|---|
| Clear noon | 3.77 ms |
| Rain | 3.92 ms |
| Storm | 3.87 ms |
| Snow | 3.95 ms |
| Clear night | 3.36 ms |

## FAQ

**Does it work with Ultra Dynamic Sky or my own sky?**
Yes: leave the Time Weather Sky out and read the subsystem (**Get Time Of Day**, **Get Weather
Mix**, **Get Sun Direction**) to drive yours. The clock, weather, ground, events and saving don't
need the sky.

**Can the sun follow a real place and date?**
No. Each season sets its sunrise, sunset and noon sun height; the sun rises at the profile's
**Sunrise Yaw**.

**Does it save on its own?**
No: it saves with your save system. The state is `SaveGame` on the state actor, or one struct from
**Get State** ([How-tos](how-to.md#save-the-time-and-weather)).
