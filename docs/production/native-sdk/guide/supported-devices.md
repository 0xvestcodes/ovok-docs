---
title: Supported Bluetooth devices
description: Complete list of devices in the @ovok/native Bluetooth catalog.
---

# Supported Bluetooth devices

This page lists all **189** entries in the `SUPPORTED_DEVICES` catalog for `@ovok/native` **1.10.4**. Each row has at least one `acceptedDevices` declaration and can be used to configure Bluetooth discovery.

Use the [device catalog guide](/native-sdk/guide/device-catalog) to display an entry and pass its accepted-device declarations to `BTProvider`. A family entry may cover multiple model-specific declarations, and family and model entries can both appear when the SDK exposes both choices.

## Compatibility notes

- A catalog entry is a decoder and name/profile match declaration. Confirm the exact device variant and firmware your app supports; matching a product-family name does not guarantee every revision behaves the same way.
- Bluetooth SIG entries describe standard profiles from any compliant manufacturer. They do not certify every product that advertises Bluetooth.
- This list is generated from the SDK's `SUPPORTED_DEVICES` export. For devices not listed here, see [custom device declarations](/native-sdk/components/bt-management/custom-devices).

## Any compliant manufacturer

| Device or model family | Supported measurements |
| --- | --- |
| Bluetooth SIG blood-pressure devices | Blood pressure |
| Bluetooth SIG heart-rate monitors | Heart rate |
| Bluetooth SIG pulse oximeters | Blood oxygen and pulse rate |
| Bluetooth SIG thermometers | Body temperature |
| Bluetooth SIG weight scales | Body weight |

## AOJ Medical

| Device or model family | Supported measurements |
| --- | --- |
| AOJ-20A | Body temperature |

## BOSCH + SOHN GmbH u. Co. KG

| Device or model family | Supported measurements |
| --- | --- |
| boso medicus system | Blood pressure |

## Contec Medical Systems

| Device or model family | Supported measurements |
| --- | --- |
| Contec BC401 / BC01 | Uric acid |

## GlucoCheck

| Device or model family | Supported measurements |
| --- | --- |
| GlucoCheck Gold | Blood glucose |

## HARTMANN

| Device or model family | Supported measurements |
| --- | --- |
| Veroval Activity tracker | Step count, Heart rate |
| Veroval compact+ BPU26 | Blood pressure |
| Veroval compact+ BPW26 | Blood pressure |
| Veroval duo control | Blood pressure |
| Veroval ECG | ECG, Blood pressure |
| Veroval Fusion | Blood pressure |

## Lepu Medical / Viatom

| Device or model family | Supported measurements |
| --- | --- |
| AP-20 | Blood oxygen and pulse rate |
| AP-20-WPS | Blood oxygen and pulse rate |
| Aura_BP2 | Blood pressure, ECG |
| BabyO2 | Blood oxygen and pulse rate |
| Band-WU | Blood oxygen and pulse rate |
| BBSM BS1 | Baby sleep |
| BBSM S1 | Blood oxygen and pulse rate |
| BBSM S2 | Blood oxygen and pulse rate |
| BBSM S3 | Blood oxygen and pulse rate |
| Bioland-BGM | Blood glucose |
| BP2 | Blood pressure, ECG |
| BP2A | Blood pressure |
| BP2A Nexus | Blood pressure |
| BP2T | Blood pressure |
| BP2V | Blood pressure |
| BP2W | Blood pressure, ECG |
| BP3 | Blood pressure |
| BP3-B | Blood pressure |
| BP3-C1 | Blood pressure |
| BP3-C2 | Blood pressure |
| BP3A | Blood pressure |
| BP3B | Blood pressure |
| BP3C | Blood pressure |
| BP3D | Blood pressure |
| BP3E | Blood pressure |
| BP3F | Blood pressure, ECG |
| BP3G | Blood pressure |
| BP3H | Blood pressure |
| BP3K | Blood pressure |
| BP3L | Blood pressure |
| BP3Z | Blood pressure |
| BP4 Flex | Blood pressure |
| BPM-188 | Blood pressure |
| BPW1 | Blood pressure |
| BUZUD-CML | ECG |
| Cardio AI | Heart rate, ECG |
| Checkme EX | ECG |
| Checkme lite A | ECG |
| Checkme Pod | Blood oxygen and pulse rate, Body temperature |
| Checkme Pod-WPS | Blood oxygen and pulse rate, Body temperature |
| CheckmeLE | ECG |
| CMRing | Blood oxygen and pulse rate |
| CMTouch | Heart rate, ECG |
| DuoEK | Heart rate, ECG |
| EM-B | Heart rate, ECG |
| EM-W | Heart rate, ECG |
| ER1 | Heart rate, ECG |
| ER1-H | Heart rate, ECG |
| ER1-L | Heart rate, ECG |
| ER1-S | Heart rate, ECG |
| ER1-SP | Heart rate, ECG |
| ER1-W | Heart rate, ECG |
| ER1S | Heart rate, ECG |
| ER2 | Heart rate, ECG |
| ER2-S | Heart rate, ECG |
| ER3 | Heart rate, ECG |
| F5 | Body weight |
| F8 | Body weight |
| Genial-T31 | Body temperature |
| GM_300SNT | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| GM_300SNT-BLE | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| HDM3D | Blood pressure |
| HDM3G | Blood pressure, ECG |
| HHM1 | Heart rate, ECG |
| HHM2 | Heart rate, ECG |
| HHM3 | Heart rate, ECG |
| KidsO2 | Blood oxygen and pulse rate |
| KidsO2-WPS | Blood oxygen and pulse rate |
| KS-60FW | Blood oxygen and pulse rate |
| Le S5 | Body weight |
| Lepod | Heart rate, ECG, Blood oxygen and pulse rate, Respiratory rate, Body temperature |
| LepodPro | Heart rate, ECG, Blood oxygen and pulse rate, Respiratory rate, Body temperature |
| Lescale F3 | Body weight |
| Lescale F4P | Body weight |
| Lescale P3 | Body weight |
| LP ER2 | Heart rate, ECG |
| LP-BP2W | Blood pressure |
| LPM311 | Lipid panel |
| M12 | Heart rate, ECG |
| M5 | Heart rate, ECG |
| N9+BP2 | Blood pressure, ECG |
| O2 | Blood oxygen and pulse rate |
| O2 Intg | Blood oxygen and pulse rate |
| O2BAND | Blood oxygen and pulse rate |
| O2M | Blood oxygen and pulse rate |
| O2M-WPS | Blood oxygen and pulse rate |
| O2NCI | Blood oxygen and pulse rate |
| O2R WAVE | Blood oxygen and pulse rate |
| O2Ring | Blood oxygen and pulse rate |
| O2Ring S | Blood oxygen and pulse rate |
| O2Ring SC | Blood oxygen and pulse rate |
| O2Ring SF | Blood oxygen and pulse rate |
| O2Ring SP | Blood oxygen and pulse rate |
| O2Ring-RE | Blood oxygen and pulse rate |
| O2RingF | Blood oxygen and pulse rate |
| O2RMed S | Blood oxygen and pulse rate |
| Oxyfit | Blood oxygen and pulse rate |
| Oxyfit-WPS | Blood oxygen and pulse rate |
| Oxylink | Blood oxygen and pulse rate |
| OxyRing | Blood oxygen and pulse rate |
| OxyU | Blood oxygen and pulse rate |
| OxyU SE | Blood oxygen and pulse rate |
| PC_300SNT | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| PC_300SNT-BLE | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| PC-100 | Blood pressure, Blood oxygen and pulse rate |
| PC-200 | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| PC-200-BLE | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| PC-60F_SN | Blood oxygen and pulse rate |
| PC-60NW | Blood oxygen and pulse rate |
| PC-60NW_BLE | Blood oxygen and pulse rate |
| PC-60NW_SN | Blood oxygen and pulse rate |
| PC-60NW-1_SN | Blood oxygen and pulse rate |
| PC-66B | Blood oxygen and pulse rate |
| PC-68B | Blood oxygen and pulse rate |
| PC66B-VE | Blood oxygen and pulse rate |
| PC80B | ECG |
| PC80B_BLE: | ECG |
| PC80B-BLE | ECG |
| PF-10 | Blood oxygen and pulse rate |
| PF-10AW | Blood oxygen and pulse rate |
| PF-10AW1 | Blood oxygen and pulse rate |
| PF-10BW | Blood oxygen and pulse rate |
| PF-10BW1 | Blood oxygen and pulse rate |
| PF-20 | Blood oxygen and pulse rate |
| PF-20AW | Blood oxygen and pulse rate |
| PF-20B | Blood oxygen and pulse rate |
| PF10AW-ME | Blood oxygen and pulse rate |
| PF10BW-VE | Blood oxygen and pulse rate |
| PM10 | Heart rate, ECG |
| PO6B-WE | Blood oxygen and pulse rate |
| PoctorM3102 | Blood glucose, Uric acid |
| POD-1_SN | Blood oxygen and pulse rate |
| POD-1W-WU | Blood oxygen and pulse rate |
| POD-2B_SN | Blood oxygen and pulse rate |
| Pulsebit | ECG |
| QC-200 | Blood pressure, Blood oxygen and pulse rate, Body temperature, Blood glucose, ECG |
| R20 | Respiratory therapy |
| R200 | Respiratory therapy |
| S5W_SN | Blood oxygen and pulse rate |
| S5W-VU | Blood oxygen and pulse rate |
| S6W | Blood oxygen and pulse rate |
| S6W1 | Blood oxygen and pulse rate |
| S7BW | Blood oxygen and pulse rate |
| S7W | Blood oxygen and pulse rate |
| S8-AW | Blood oxygen and pulse rate |
| SA10AW-PU | Blood oxygen and pulse rate |
| SHQO2Pro | Blood oxygen and pulse rate |
| SI PO2 | Blood oxygen and pulse rate |
| SleepO2 | Blood oxygen and pulse rate |
| SleepU | Blood oxygen and pulse rate |
| SP-20 | Blood oxygen and pulse rate |
| SP-20-BLE | Blood oxygen and pulse rate |
| SP-20-WPS | Blood oxygen and pulse rate |
| TMB_2088 | Blood pressure |
| TMB-2288 | Blood pressure |
| VBeat | Heart rate |
| VTM 20F | Blood oxygen and pulse rate |
| WBP-02 | Blood pressure |
| WearO2 | Blood oxygen and pulse rate |
| ZH-SG-A606 | Blood glucose |

## TaiDoc Technology Corporation

| Device or model family | Supported measurements |
| --- | --- |
| TaiDoc TD4216 | Blood glucose |
| TeleBGM Gen1 BLE | Blood glucose |

## Trasense / Shenzhen Pucheng Technology

| Device or model family | Supported measurements |
| --- | --- |
| Trasense S9 (SH09) | Step count, Heart rate |

## UEBE Medical GmbH

| Device or model family | Supported measurements |
| --- | --- |
| cyclotest mySense | Body temperature |
| visomat comfort soft BT | Blood pressure |

## Viatom (Lepu Medical)

| Device or model family | Supported measurements |
| --- | --- |
| Checkme | ECG, Heart rate, Blood oxygen and pulse rate, Blood pressure, Body temperature |
| Viatom BP2 | Blood pressure, ECG |
| Viatom BP2A / BP2T / BP2W | Blood pressure, ECG |
| Viatom BP3 series | Blood pressure, ECG |
| Viatom ER1 / ER2 / ER3 | Heart rate, ECG |
| Viatom F4 / Lescale | Body weight |
| Viatom Lepod / LepodPro | Heart rate, ECG, Blood oxygen and pulse rate, Respiratory rate, Body temperature |
| Viatom O2Ring / Oxyfit / KidsO2 / BabyO2 | Blood oxygen and pulse rate |
| Viatom OxySmart / PC60WF | Blood oxygen and pulse rate |
