export const knowledgeBase = [
  {
    "id": "DB-001",
    "module": "STATUS REPORTING FORMATS",
    "page": 1,
    "section": "ERROR LOG REPORTS",
    "content": "STATUS REPORTING FORMATS\nERROR LOG REPORTS\n• Hardware and High Order Comms\n• Current time\n• Date and time log last cleared\n• Sequence number of log entry (or start and end seq.\nnumbers if multiple entry, plus number of\noccurrences).\n• Date and Time error was logged (or date/time of first\nand last entry when multiple entries)\n• The service name\n• Severity - The M-STATUS value\n• M-DATA - Up to 11 bytes of M-DATA\n• If output is to the display, number of entries still to be\ndisplayed.\nExample\nHARDWARE MODULE ERROR LOG 10:15:45\nLAST CLEARED 02/02/93 09:20:18\nSEQ 0062\nLOGGED 12/03 21:12\nNAME: PASSBOOK-PRINTER\nSEVERITY 01 M-STATUS 07\nM-DATA OE 04 00 10 08 00 42 B1 44 81\n*** 01 MORE ENTRIES ***\n< ERROR LOG MENU MORE ENTRIES >",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-002",
    "module": "STATUS REPORTING FORMATS",
    "page": 2,
    "section": "DIAGNOSTIC REPORTS",
    "content": "STATUS REPORTING FORMATS\nDIAGNOSTIC REPORTS\n• Device name\n• Test name\n• Prompt for operator action (if any)\n• Error message (if any)\n• One or more of:\n• MCODE translation\n• M-STATUS value\n• M-STATUS translation\n• M-DATA (if any)\nExample 1\nCURRENCY DISPENSER\nPURGE\nEVENT EXPECTED\nM-STATUS=00\nGOOD\nTEST PASSED\nM-STATUS=00\nGOOD\nM-DATA\n06 00 00\nExample 2\nCURRENCY DISPENSER\nPRESENT\nTEST FAILED\nM-STATUS=34\nNO BILLS PROVIDED FOR OP.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-003",
    "module": "ALARMS",
    "page": 3,
    "section": "M-STATUS",
    "content": "ALARMS\nM-STATUS\n00 No error\n03 Turnaround test\n146 SDC link failed\nM-DATA (For M-STATUS = 00)\nByte 0 Sensor number 0 (Composite):\n30 Inactive\n31 Active.\nByte 1 Sensor number 1 (Safe Door):\n30 Inactive\n31 Active.\nByte 2 Sensor number 2 (Silent Alarm):\n30 Inactive\n31 Active.\nByte 3 Sensor number 3 (Tamper):\n30 Inactive\n31 Active.\nByte 4 Sensor number 4 (Not Allocated):\n30 Inactive\n31 Active.\nByte 5 Sensor number 5 (Not Allocated):\n30 Inactive\n31 Active.\nM-DATA (For M-STATUS = 03)\nThe turnaround tests for the miscellaneous interface devices are\nrun from the INDICATORS menu.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-004",
    "module": "BANKSYS SECURITY MODULE",
    "page": 4,
    "section": "TURNAROUND PLUG",
    "content": "BANKSYS SECURITY MODULE\nTURNAROUND PLUG\nA turnaround plug is required for the edge of the board\nturnaround test.\nM-STATUS\n00 Good\n01 SCM sends AKO (CRC error) or service receives\ncorrupt data from SCM (CRC error)\n02 SCM sends incorrect character\n03 SCM does not respond\n04 SCM not ready to receive/send\n05 RS232\\TTL Interface not present\n06 Serial port error\n07 Not configured\n97 Timeout error\n98 Communications error\nM-DATA\nByte 0\n00 Reset\n01 Send Command\n02 Receive response\n60 Turnaround test",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-005",
    "module": "BANKSYS SECURITY MODULE",
    "page": 5,
    "section": "M-DATA",
    "content": "BANKSYS SECURITY MODULE\nM-DATA\nByte 1\nBit 7 Not configured\nBit 6 RX timeout\nBit 5 TX timeout\nBit 4 DSR/CTS error\nBit 3 Framing error\nBit 2 Overrun error\nBit 1 Parity error\nBit 0 CRC error\nNote 1: The DSR/CTS error is returned if the RS232/TTL\nconverter board is not present.\nNote 2: The not configured error is returned if the serial\ncomms driver failed to open the selected serial port\nduring configuration.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-006",
    "module": "CARDHOLDER KEYBOARD",
    "page": 6,
    "section": "M-STATUS",
    "content": "CARDHOLDER KEYBOARD\nM-STATUS\n00 No error.\n06 Security Module (SM) required a reset and the reset\nwas successful (EKC only).\n07 SM required a reset and the reset was unsuccessful\n(EKC only).\n146 SDC link failure.\nM-DATA\nThe Key Detect test returns the three-digit decimal\nnumbers shown in the following figures:\nFunction Display Keys\n007\n006\n005\n004\n003\n002\n001\n000",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-007",
    "module": "CARDHOLDER KEYBOARD",
    "page": 7,
    "section": "Alphanumeric Keyboard",
    "content": "CARDHOLDER KEYBOARD\nAlphanumeric Keyboard\n048\n051 052 067 068 084 100 116 115 099 083 016 017 018 019\n020 021 022 023\n036 037 038 039\n032 033 034 035\n087 050 053 066 069 085 101 117 114 098 082\n049 054 065 070 086 102 118 113 097 081\n055 064 071 112 096 080\nNumeric Keyboard\nThe codes returned for the numeric keyboard are the\nsame as those for the numeric pad on the alphanumeric\nkeyboard shown above.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-008",
    "module": "COIN DISPENSER MODULE",
    "page": 8,
    "section": "M-STATUS",
    "content": "COIN DISPENSER MODULE\nM-STATUS\n00 Good, no error\n01 Reserved\n02 MEDIA_LOW one or more of the hoppers indicating\nlow coin\n03 MEDIA_EMPTY  one or more hoppers empty\n04 HOPPER_JAM a coin appears jammed in a hopper\n05 TRANSPORT_JAM a coin has not appeared in\ntransport and is assumed jammed\n06 TRANSPORT_BLOCKED transport sensor was\nblocked when the dispense command was received.\nTampering suspected.\n07 SENSOR_FAIL a hopper appears to have failed\n08 HOPPER_FUSED a hopper fuse has blown\n09 Reserved\n10 NOT_INITIALIZED  coin low threshold not set up\n11 TAMPER_DETECTED command sent while tamper\nswitch active\n12 NOT_CLEARED command sent when clear required\n13 HOPPER_MISSING coins specified from a removed\nhopper\n14 DIAG_DISPENSE_ERROR dispenser not racked out\nduring diagnostic dispense.\nM-DATA\nByte 0\nBit 7 Clear\nBit 6 Get thresholds\nBit 5 Set thresholds\nBit 4 Clear counts\nBit 3 Read counts\nBit 2 Dispense status\nBit 1 Dispense by position",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-009",
    "module": "COIN DISPENSER MODULE",
    "page": 9,
    "section": "M-DATA",
    "content": "COIN DISPENSER MODULE\nM-DATA\nByte 1\nBit 7 Reserved (0)\nBit 6 Reserved (0)\nBit 5 Tamper sensor (1 = tampering)\nBit 4 Transport sensor (1 = blocked)\nBit 3 Hopper 4 low sensor (1 = low)\nBit 2 Hopper 3 low sensor (1 = low)\nBit 1 Hopper 2 low sensor (1 = low)\nBit 0 Hopper 1 low sensor (1 = low)\nByte 2\nBit 7 Hopper 4 LED malfunction\nBit 6 Hopper 3 LED malfunction\nBit 5 Hopper 2 LED malfunction\nBit 4 Hopper 1 LED malfunction\nBit 3 Hopper 4 jammed\nBit 2 Hopper 3 jammed\nBit 1 Hopper 2 jammed\nBit 0 Hopper 1 jammed\nByte 3\nBit 7 Hopper 4 removed\nBit 6 Hopper 3 removed\nBit 5 Hopper 2 removed\nBit 4 Hopper 1 removed\nBit 3 Hopper 4 fuse blown\nBit 2 Hopper 3 fuse blown\nBit 1 Hopper 2 fuse blown\nBit 0 Hopper 1 fuse blown",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-010",
    "module": "COIN DISPENSER MODULE TI",
    "page": 10,
    "section": "M-DATA",
    "content": "COIN DISPENSER MODULE TI\nM-DATA\nByte 0 Dispenser status\nByte 1 Hopper No. 1 status\nByte 2 Hopper No. 2 status\nByte 3 Hopper No. 3 status\nByte 4 Hopper No. 4 status\nThe status can be:\n• 00 = In\n• 01 = Out.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-011",
    "module": "CURRENCY DISPENSER",
    "page": 11,
    "section": "M-STATUS",
    "content": "CURRENCY DISPENSER\nM-STATUS\n00 No error.\n01 Dispense requested from a cassette which is not\ninstalled or no cassettes installed during self-test.\n02 Too many bills being rejected, for example, undersize,\noversize, multiple or extra bills.\n03 Pick failure.\n04 Pick failure plus low (out of bills).\n05 Sensor failure or currency jam in main transport.\n06 Reserved\n07 Purge bin not present.\n08 Purge bin overfill sensor blocked.\n09 Communications failure between Command and\nExecution firmware. Current replenishment\ninformation may not have been determined.\n10 Operation not attempted because the device or a\ncassette type is FATAL from a previous operation. (A\nreset of SOH to HEALTHY must be performed to clear\nthis condition).\n11 Operation not attempted due to one of the following:\n• Bills are still stacked in the transport from a\nprevious operation.\n• Bills may not have been cleared from the\ntransport due to an unrecovered error during a\nprevious operation.\n• The dispenser has been powered up and no\nCLEAR/CLEAR-DIAG has been issued. A\nCLEAR must be performed to clear this condition.\n12 Presenter clamping mechanism failed or jammed.\n13 Exit shutter jammed open.\n14 Exit shutter jammed closed.\n15 Reserved\n16 Main transport timing disk did not operate correctly or\nthe main ac motor failed.\n17 Reserved.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-012",
    "module": "CURRENCY DISPENSER",
    "page": 12,
    "section": "M-STATUS",
    "content": "CURRENCY DISPENSER\nM-STATUS\n18 Currency jam in presenter transport or transport\nsensor failure.\n19 Exit sensor blocked on next operation after a good\npresent. (Bills may not have been removed from exit\nslot).\n20-27 Reserved\n28 An area of NVRAM cannot be accessed (SOH cannot\nbe updated).\n29 Presenter transport timing disk did not operate\ncorrectly or motor failed.\n30 One of the presenter transport sensors failed clear or\nblocked.\n31 Reserved\n32 Heartbeat on execution processor failed (80652).\n33 Communications failure on the I2C bus of the\nexecution processor (80652).\n34 A present bills operation has been attempted without\nany bills being stacked or a retract operation has been\nattempted with no bills presented.\n35 Operation incomplete due to ac and 24V dc power\ndisconnection through interlock.\n36 Pick valve test not attempted because cassettes were\ninstalled.\n37 TI service switched ON.\n38 TI service switched OFF.\n39 LVDT or associated circuitry malfunctioning.\n40 Bill parameters not configured.\n41 An attempt to pick from a cassette which has been\ndisabled for In Service Replenishment.\n146 SDC link failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-013",
    "module": "CURRENCY DISPENSER",
    "page": 13,
    "section": "M-DATA",
    "content": "CURRENCY DISPENSER\nM-DATA\nByte 0 Firmware level commands:\n00 Reset\n01 Stack\n02 Present\n03 Move clamp to present\n04 Clear main transport\n05 Check if bills taken\n06 Purge\n07 Set bill widths\n08 Set bill singularities\n09 Set bill presentation order\n0A Read dispense counts\n0B Clear dispense counts\n0C Read configured parameters\n0D Read container status\n0E Read virtual cassette type\n0F Rotate to home position\n10 Close shutter command\n11 Main motor test\n12 Pick valve test\n13 Learn bill parameters\n14 Exit shutter test\n15 Presenter bill motor test\n16 Presenter clamp test\n17 Sensor test\n1B Disable Hamming Codes\n1C Pre-present",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-014",
    "module": "CURRENCY DISPENSER",
    "page": 14,
    "section": "DISPENSER M-DATA (Byte 0 = 01, 04, 13)",
    "content": "CURRENCY DISPENSER\nDISPENSER M-DATA (Byte 0 = 01, 04, 13)\nByte 1 Main Dispenser Status:\nBit 7=1 Virtual cassette type/position 3 is low on bills\nBit 6=1 Virtual cassette type/position 4 is low on bills\nBit 5=0 Always\nBit 4=1 Pick fail occurred\nBit 3=1 Fatal malfunction INOP flag set\nBit 2=1 Self test command\nBit 1=1 Virtual cassette type/position 1 is low on bills\nBit 0=1 Virtual cassette type/position 2 is low on bills\nByte 2 Auxiliary Status Virtual Cassette Type 1:\n02 Purge bin not installed\n03 Pick failure\n04 Invalid pick interrupt\n09 Bill seen at pre-LVDT sensor when not expected\n0C Purge bin overfill or SOH active initially on stack or at\nend of clear\n10 Exit shutter not closed or closed sensor failed\nindicating not closed, or open sensor failed indicating\nopen\n11 Pick sensor blocked initially or SOH active initially or\nat end of clear\n14 Pre-LVDT sensor blocked or SOH active initially or at\nend of clear\n21 Pre-LVDT failed clear during operation\n22 Pre-LVDT sensor failed blocked or bill jam during\noperation\n27 Presenter clamp not in home position initially or clamp\nhome sensor failed blocked\n40 Virtual cassette type not installed\n41 TSEN1 blocked or SOH active initially on stack or at\nend of clear (purge path)\n42 TSEN2 blocked or SOH active initially on stack or at\nend of clear (clamp position)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-015",
    "module": "CURRENCY DISPENSER",
    "page": 15,
    "section": "DISPENSER M-DATA",
    "content": "CURRENCY DISPENSER\nDISPENSER M-DATA\n43 TSEN3 blocked or SOH active initially on stack or at\nend of clear\n44 TSEN4 blocked or SOH active initially on stack or at\nend of clear\n45 TSEN5 blocked or SOH active initially on stack or at\nend of clear (exit sensor for 567X R/A)\n46 TSEN6 blocked or SOH active initially on stack or at\nend of clear\n47 TSEN7 blocked or SOH active initially on stack or at\nend of clear (exit sensor for 576X F/A)\n48 TSEN8 blocked or SOH active initially on stack or at\nend of clear (exit sensor for 568X TTW)\n49 I2C failure initially\n4A I2C failure during operation\n4B Main transport timing disk too slow\n4C Reserved\n4D Main transport timing disk failed\n4E Pick sensor failed clear initially\n4F Pick sensor failed blocked or bill jam during operation\n50 Pre-LVDT sensor failed clear initially\n51 TSEN1 failed clear initially on stack or at end of clear\n52 TSEN2 failed clear initially on stack or at end of clear\n53 TSEN3 failed clear initially on stack or at end of clear\n54 TSEN4 failed clear initially on stack or at end of clear\n55 TSEN5 failed clear initially on stack or at end of clear\n56 TSEN6 failed clear initially on stack or at end of clear\n57 TSEN7 failed clear initially on stack or at end of clear\n58 TSEN8 failed clear initially on stack or at end of clear\n59 Purge bin overfill failed clear initially\n5A Gulp feed detected\n5B Interlock open initially\n5C Interlock open during operation\n60 Reference null reading too low LVDT #1 (right-hand)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-016",
    "module": "CURRENCY DISPENSER",
    "page": 16,
    "section": "DISPENSER M-DATA",
    "content": "CURRENCY DISPENSER\nDISPENSER M-DATA\n61 Reference null reading too low LVDT #2 (left-hand)\n62 Reference null reading too high LVDT #1 (right-hand)\n63 Reference null reading too high LVDT #2 (left-hand)\n64 LVDT fault - too few timing wheel interrupts received\non execution processor\n65 LVDT fault - execution processor did not receive a\nresponse to an LVDT request within the required time\n70 Cassette already FATAL because of too many pick\nfails, rejects cassette empty or could not learn from\ncassette\n71 Too many interrupts at pick sensor or pre-LVDT\nsensor\n72 Bill parameters not configured\n73 Total thickness of bills picked on a bill learn has\nreached the limit that can safely be purged\nByte 3 Auxiliary Status Virtual Cassette Type 2.\n(Same as for Byte 2)\nByte 4 Auxiliary Status Virtual Cassette Type 3.\n(Same as for Byte 2)\nByte 5 Auxiliary Status Virtual Cassette Type 4.\n(Same as for Byte 2)\nByte 6 Divert Reason, Virtual Cassette Type 1.\nBit 7 = 1 Inaccurate bill count or unable to learn bill parameters\nduring Learn Bill Parameters command\nBit 6 = 1 Thermistor indicates cold\nBit 5 = 1 Cassette not installed\nBit 4 = 1 At least one extra bill detected\nBit 3 = 1 At least one long bill detected\nBit 2 = 1 At least one short bill detected\nBit 1 = 1 At least one multiple bill detected\nBit 0 = 1 At least one over length bill detected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-017",
    "module": "CURRENCY DISPENSER",
    "page": 17,
    "section": "DISPENSER M-DATA",
    "content": "CURRENCY DISPENSER\nDISPENSER M-DATA\nByte 7 Divert Reason, Virtual Cassette Type 2.\n(Bit information same as Byte 6)\nByte 8 Divert Reason, Virtual Cassette Type 3.\n(Bit information same as Byte 6)\nByte 9 Divert Reason, Virtual Cassette Type 4.\n(Bit information same as Byte 6)\nPRESENTER M-DATA (Byte 0 = 02, 03, 06, 0F, 1C)\nByte 1 Presenter Status:\n00 Operation successful\n01 Shutter jammed closed during operation or open\nsensor failed indicating not open\n02 Shutter jammed open during operation or closed\nsensor failed indicating not closed\n04 Clamp not in correct position initially\n06 Clamp jammed moving home or home sensor failed\nshowing not home\n07 Clamp jammed moving to present or present sensor\nfailed showing not present\n0C Overfill sensor blocked initially\n11 Overfill sensor failed clear\n13 Overfill sensor blocked at end of purge operation\n14 TSEN1 blocked or SOH line active initially on present\nor at end of purge\n15 TSEN2 blocked or SOH line active initially on present\nor at end of purge\n16 TSEN3 blocked or SOH line active initially on present\nor at end of purge",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-018",
    "module": "CURRENCY DISPENSER",
    "page": 18,
    "section": "PRESENTER M-DATA",
    "content": "CURRENCY DISPENSER\nPRESENTER M-DATA\n17 TSEN4 blocked or SOH line active initially on present\nor at end of purge\n18 TSEN5 blocked or SOH line active initially on present\nor at end of purge\n19 TSEN6 blocked or SOH line active initially on present\nor at end of purge.\n1A TSEN7 blocked or SOH line active initially on present\nor at end of purge\n1B TSEN8 blocked or SOH line active initially on present\nor at end of purge\n1C TSEN1 failed clear initially on present or at end of\npurge\n1D TSEN2 failed clear initially on present or at end of\npurge\n1E TSEN3 failed clear initially on present or at end of\npurge\n1F TSEN4 failed clear initially on present or at end of\npurge\n20 TSEN5 failed clear initially on present or at end of\npurge\n21 TSEN6 failed clear initially on present or at end of\npurge\n22 TSEN7 failed clear initially on present or at end of\npurge\n23 TSEN8 failed clear initially on present or at end of\npurge\n24 TSEN1 failed clear during operation\n25 TSEN2 failed clear during operation\n26 TSEN3 failed clear during operation\n27 TSEN4 failed clear during operation\n28 TSEN5 failed clear during operation\n29 TSEN6 failed clear during operation\n2A TSEN7 failed clear during operation\n2B TSEN8 failed clear during operation",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-019",
    "module": "CURRENCY DISPENSER",
    "page": 19,
    "section": "PRESENTER M-DATA",
    "content": "CURRENCY DISPENSER\nPRESENTER M-DATA\n2C TSEN1 or SOH input failed blocked or bill jam during\noperation\n2D TSEN2 or SOH input failed blocked or bill jam during\noperation or clamp present sensor failure\n2E TSEN3 or SOH input failed blocked or bill jam during\noperation\n2F TSEN4 or SOH input failed blocked or bill jam during\noperation\n30 TSEN5 or SOH input failed blocked or bill jam during\noperation\n31 TSEN6 or SOH input failed blocked or bill jam during\noperation\n32 TSEN7 or SOH input failed blocked or bill jam during\noperation\n33 TSEN8 or SOH input failed blocked or bill jam during\noperation\n34 Presenter transport timing wheel failed to operate\ncorrectly\n35 Reserved\n36 Interlock open initially\n37 Interlock open during operation\n38 Clamp jammed in home position (attempting to move\nto present)\n39 Clamp jammed in present position (attempting to\nmove to home)\n3A Clamp home sensor failed indicating home\n3B Clamp present sensor failed indicating present\n3C Shutter jammed closed/closed during operation\n3D Shutter jammed open/opened during operation\n3E Shutter open sensor failed indicating open\n3F Shutter closed sensor failed indicating closed\n40 Purge bin not installed initially on present or at end of\npurge\n41 Bill jam has caused presenter motor to fail",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-020",
    "module": "CURRENCY DISPENSER",
    "page": 20,
    "section": "PRESENTER  M-DATA",
    "content": "CURRENCY DISPENSER\nPRESENTER  M-DATA\nByte 2:\n00 Bills seen at purge/overfill sensor during the operation\n(purge only)\n01 Bills not seen at purge/overfill sensor during the initial\npurge operation\n02 Bills remaining in transport after the operation is\ncomplete (purge only)\n03 An unknown present occurred\nMAIN MOTOR M-DATA (Byte 0 = 11)\nByte 1\n00 Good operation\n01 Timing wheel slow\n02 Timing wheel fast\n03 Timing wheel failed\n04 Timing wheel too slow\n05 Timing wheel too fast\nByte 2\nNumber of timing wheel ticks seen during the test.\nEXIT SHUTTER M-DATA (Byte 0 = 10, 14)\nByte 1\n00 Operation successful\n01 Shutter closed sensor indicated closed when it should\nhave been not closed\nByte 2\n00 Operation successful\n01 Shutter open sensor indicated open when it should\nhave been not open",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-021",
    "module": "CURRENCY DISPENSER",
    "page": 21,
    "section": "EXIT SHUTTER M-DATA",
    "content": "CURRENCY DISPENSER\nEXIT SHUTTER M-DATA\nByte 3\n00 Operation successful\n01 Shutter closed sensor indicated not closed when it\nshould have been closed\nByte 4\n00 Operation successful\n01 Shutter open sensor indicated not open when it should\nhave been open.\nPRESENTER BILL MOTOR M-DATA (Byte 0 = 15)\nByte 1 Forwards Operation Status Slow Speed:\n00 Good operation\n01 Timing wheel slow\n02 Timing wheel fast\n03 Timing wheel failed\n04 Timing wheel too slow\n05 Timing wheel too fast\nByte 2 Forwards Operation Status High Speed:\n(status is the same as Byte 1)\nByte 3 Reverse Operation Status Slow Speed:\n(status is the same as Byte 1)\nByte 4 Reverse Operation Status High Speed:\n(status is the same as Byte 1)\nByte 5 No. of timing wheel ticks forwards slow\nByte 6 No. of timing wheel ticks forwards fast\nByte 7 No. of timing wheel ticks reverse slow\nByte 8 No. of timing wheel ticks reverse fast.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-022",
    "module": "CURRENCY DISPENSER",
    "page": 22,
    "section": "PRESENTER CLAMP M-DATA (Byte 0 = 16)",
    "content": "CURRENCY DISPENSER\nPRESENTER CLAMP M-DATA (Byte 0 = 16)\nByte 1\n00 Operation successful\n01 Clamp home indicated home when it should have\nbeen not home\nByte 2\n00 Operation successful\n01 Clamp present indicated present when it should have\nbeen not present\nByte 3\n00 Operation successful\n01 Clamp home indicated not home when it should have\nbeen home\nByte 4\n00 Operation successful\n01 Clamp present indicated not present when it should\nhave been present.\nSENSOR/SWITCH M-DATA (Byte 0 = 17)\nUnless otherwise stated, all transport sensors give a low\nreading when blocked and all other sensors give a high reading\nwhen blocked.\nByte 1 A/D reading of zero reference (5670\nonly)\nByte 2 Pre-LVDT sensor (reading from\nexecution processor)\n00 Sensor clear and healthy\n01 Sensor blocked and healthy\n02 Sensor clear and unhealthy\n03 Sensor blocked and unhealthy.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-023",
    "module": "CURRENCY DISPENSER",
    "page": 23,
    "section": "SENSOR/SWITCH M-DATA",
    "content": "CURRENCY DISPENSER\nSENSOR/SWITCH M-DATA\nByte 3 A/D reading of LVDT No. 1\nByte 4 A/D reading of LVDT No. 2\nByte 5 Presenter clamp home position sensor\n(status is the same as Byte 2)\nByte 6 Presenter clamp present position\nsensor\n(status is the same as Byte 2)\nByte 7 Exit shutter open sensor (high=open)\n(status is the same as Byte 2)\nByte 8 Exit shutter closed sensor (high=closed)\n(status is the same as Byte 2)\nByte 9 A/D reading of 80H reference (5670\nonly)\nByte 10 Main transport timing disk sensor\n(reading from execution processor)\n(status is the same as Byte 2)\nByte 11 Presenter transport timing disk sensor\n(status is the same as Byte 2)\nByte 12 Purge bin in sensor\n(status is the same as Byte 2)\nByte 13 Purge bin overfill sensor\n(status is the same as Byte 2)\nByte 14 TSEN1 (purge path)\n(status is the same as Byte 2)\nByte 15 TSEN2 (clamp position)\n(status is the same as Byte 2)\nByte 16 TSEN3\n(status is the same as Byte 2)\nByte 17 TSEN4\n(status is the same as Byte 2)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-024",
    "module": "CURRENCY DISPENSER",
    "page": 24,
    "section": "SENSOR/SWITCH M-DATA",
    "content": "CURRENCY DISPENSER\nSENSOR/SWITCH M-DATA\nByte 18 TSEN5 (exit sensor for interior R/A)\n(status is the same as Byte 2)\nByte 19 TSEN6\n(status is the same as Byte 2)\nNote : Transport sensor 6 will always report 0 for interior R/A\nterminals.\nByte 20 TSEN7 (exit sensor for interior F/A)\n(status is the same as Byte 2)\nNote : Transport sensor 7 will always report 0 for interior R/A\nterminals.\nByte 21 TSEN8 (exit sensor for TTW)\n(status is the same as Byte 2)\nNote : Transport sensor 8 will always report 0 for interior\nterminals.\nByte 22 Config1\n00 F/A\n01 R/A (not applicable if Config2=0)\nByte 23 Config2\n00 TTW\n01 Interior\nByte 24 Interlock switch\n00 Open, 24V and ac disconnected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-025",
    "module": "CURRENCY DISPENSER",
    "page": 25,
    "section": "SENSOR/SWITCH M-DATA",
    "content": "CURRENCY DISPENSER\nSENSOR/SWITCH M-DATA\nByte 25 Top pick sensor\n(status is the same as Byte 2)\nNote: The SOH for the pick sensors is on the I2C bus (bytes\n23 to 32 inclusive)\nByte 26 2nd pick sensor\n(status is the same as Byte 2)\nByte 27 3rd pick sensor\n(status is the same as Byte 2)\nByte 28 Bottom pick sensor\n(status is the same as Byte 2)\nByte 29 I2C bus - Top pick sensor\nBit 7 Pick sensor LED on (1=on)\nBit 6 Media low sensor (0=low notes)\nBit 5 Cassette reed switch ID4 ( 0=magnet present)\nBit 4 Cassette reed switch ID3\nBit 3 Cassette reed switch ID2\nBit 2 Cassette reed switch ID1 (cassette present)\nBit 1 Thermistor (0=low temperature)\nBit 0 Pick sensor (1=unhealthy)\nNote: The I2C bus status will be 0 if the pick module is not\nconfigured and 0FF if an I2C error is detected.\nByte 30 I2C bus - 2nd pick sensor\n(Bit information is the same as Byte 29)\nByte 31 I2C bus - 3rd pick sensor\n(Bit information is the same as Byte 29)\nByte 32 I2C bus - bottom pick sensor\n(Bit information is the same as Byte 29)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-026",
    "module": "CURRENCY DISPENSER",
    "page": 26,
    "section": "SENSOR/SWITCH M-DATA",
    "content": "CURRENCY DISPENSER\nSENSOR/SWITCH M-DATA\nByte 33 Gulp feed sensor\n(status is the same as Byte 2)\nByte 34 SDC command processor switch pack\nsetting (Bit 0 is b0)\nByte 35 Execution processor switch pack\nsetting (Bit 0 is e0)\nByte 36 Dispense enable switch status (value 00\nor  01)\nByte 37 Internal LVDT compensation factor.\nCURRENCY DISPENSER TI M-STATUS\n09 Comms fail\n28 Cannot access NVRAM\n32 Heart beat fail\n33 I2C comms fail\n37 TI ON\n38 TI OFF\nCURRENCY DISPENSER TI M-DATA\nByte 0 Purge bin status\nByte 1 Top cassette status\nByte 2 2nd cassette status\nByte 3 3rd cassette status\nByte 4 Bottom cassette status\nFor each byte, the status is:\n00 In\n01 Out\n02 Can not determine status.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-027",
    "module": "CURRENCY DISPENSER",
    "page": 27,
    "section": "CURRENCY DISPENSER SELF-TEST TDATA",
    "content": "CURRENCY DISPENSER\nCURRENCY DISPENSER SELF-TEST TDATA\nByte 0 Purge bin present/not present\n0 Not present\n1 Standard bin present\nByte 1 Physical currency cassette type in top pick\nmodule:\n0 No cassette installed\n1 Cassette type #1 installed\n2 Cassette type #2 installed\n3 Cassette type #3 installed\n4 Cassette type #4 installed\n5-255 Intelligent cassette type installed\nByte 2 State of currency cassette in top pick\nmodule\n0 A cassette is not installed\n1 Cassette state is not low\n2 Cassette low\n3 Cassette is empty\n4 Cassette FATAL\n5 Cassette position disabled for replenishment\nByte 3 Physical currency cassette type in\nsecond pick module:\n(same as Byte 1)\nByte 4 State of currency cassette in second\npick module\n(same as Byte 2)\nByte 5 Physical currency cassette type in third\npick module\n(same as Byte 1)\nByte 6 State of currency cassette in third pick\nmodule\n(same as Byte 2)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-028",
    "module": "CURRENCY DISPENSER",
    "page": 28,
    "section": "SELF-TEST TDATA",
    "content": "CURRENCY DISPENSER\nSELF-TEST TDATA\nByte 7 Physical currency cassette type in\nbottom pick module\n(same as Byte 1)\nByte 8 State of currency cassette in bottom\npick module\n(same as Byte 2)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-029",
    "module": "DIGITAL AUDIO",
    "page": 29,
    "section": "M-STATUS",
    "content": "DIGITAL AUDIO\nM-STATUS\n00 No error.\n02 File not found.\n03 Path not found.\n04 Too many open files.\n05 Access denied.\n06 Invalid file handle.\n08 Insufficient memory.\n11 Invalid format.\n15 Invalid drive.\n18 No more files.\n50 Restart failed.\n51 Software not found.\n52 Hardware not found.\n53 Play did not start, but no error was returned.\n97 Hardware failure.\nM-DATA\nByte 0 Line output attenuation level.\nByte 1 Speaker output attenuation level.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-030",
    "module": "DISK DRIVES",
    "page": 30,
    "section": "M-STATUS",
    "content": "DISK DRIVES\nM-STATUS\n00 No error.\n01 Write failure.\n02 Read failure.\n03 Drive not configured.\n04 Random read error.\n05 Seek error.\nM-DATA\nByte 0\n00 No error.\n01 Invalid function number.\n02 File not found.\n03 Path not found.\n04 Out of handles.\n05 Access denied.\n06 Invalid handle.\n07 Memory control block destroyed.\n08 Insufficient memory.\n09 Invalid memory block address.\n0A Invalid environment.\n0B Invalid format.\n0C Invalid access code.\n0D Invalid data.\n0E Unknown unit.\n0F Invalid disk drive.\n10 Cannot remove current directory.\n11 Not same device.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-031",
    "module": "DISK DRIVES",
    "page": 31,
    "section": "M-DATA",
    "content": "DISK DRIVES\nM-DATA\n12 No more files.\n13 Disk write protected.\n14 Unknown unit.\n15 Drive not ready.\n16 Unknown command.\n17 Data error (CRC).\n18 Bad request structure length.\n19 Seek error.\n1A Unknown type of medium.\n1B Sector not found.\n1D Write fault.\n1E Read fault.\n1F General failure.\n20 Sharing violation.\n21 Lock violation.\n22 Invalid disk change.\n23 FCB unavailable.\n24 Sharing buffer exceeded.\n50 File already exists.\n70 Disk is full.\n82 Disk is not formatted.\nFF General error.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-032",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 32,
    "section": "M-STATUS",
    "content": "DOCUMENT PROCESSING MODULE\nM-STATUS\n00 No error\n01 Transport jam\n02 Transport jam, shutter open\n03 Transport jam, shutter closed\n04 Shutter jam open\n05 Shutter jam closed\n06 Transport sensor fail\n14 Envelope gate jam\n15 Main motor failure\n18 Cheque gate jam\n26 No document present\n30 No magnetic ink\n34 OCR failure\n38 Document size change\n39 Document too long\n40 Document too short\n41 Envelope bin nearly full\n42 Envelope bin full\n43 7732 pocket A nearly full\n44 7732 pocket A full\n45 7732 pocket B nearly full\n46 7732 pocket B full\n50 Document present\n53 Dog-ear document\n54 Skew document\n55 Interlock voltage not present\n56 Unprintable character in write data\n57 Bad DDF zone definition\n58 DDF file manipulation error\n59 IFF file manipulation error",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-033",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 33,
    "section": "M-STATUS",
    "content": "DOCUMENT PROCESSING MODULE\nM-STATUS\n63 SCSI failure\n64 Recognition board failure\n66 In use by shared device\n68 Parameter error\n69 File access error\n70 7732 media jam\n71 Front print head nearly empty\n72 Front print head empty\n73 Rear print head nearly empty\n74 Rear print head empty\n75 Encoder ribbon nearly empty\n76 Encoder ribbon empty\n80 DPM subdevice warning error\n81 DPM subdevice fatal error\n82 Solenoid failure\n83 Alignment motor failure\n84 Document too thick\n85 Entry motor failure (5675 only)\n86 Communications error\n87 Document with holes\n88 Interlock voltage missing.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-034",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 34,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nByte 0 7732 Subdevice ID\n10 Pocket device\n20 Track device\n21 Track device\n22 Track device\n23 Track device\n30 Encoder device\n40 Front image lift camera\n50 Rear image lift camera\n60 Image processing device\n61 Image processing device\n62 Image processing device\n80 Front printer device\n81 Front printer device\n90 Rear printer device\n91 Rear printer device\nC0 Recognition device\nC1 Recognition device\nD0 7732 Operating system\nE0 DPM Sensors Device\nE1 DPM Solenoids Device\nFE File access device\nByte 1 7732 command code",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-035",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 35,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nByte 2 - For Byte 0 = 10\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-036",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 36,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\nAC Device not ready (not yet diagnosed)\nAD Interlock open\nAE No RON voltage\nB0 Pocket full\nB1 RON circuit failure\nB2 24 Volts failure\nB3 12 Volts failure\nB4 Pocket A Motor failure\nB5 Pocket B/C Motor failure\nB6 Pocket A Motor stall\nB7 Pocket B/C Motor stall\nBA Step motor drive firmware already in use",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-037",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 37,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nC0 Stepper motor failure\nC1 Motor drive circuit failure\nC2 Phase A open circuit\nC3 Phase B open circuit\nC4 Phase C open circuit\nC5 Phase D open circuit\nC6 Phase A short circuit\nC7 Phase B short circuit\nC8 Phase C short circuit\nC9 Phase D short circuit\nCA AC phase chopper failure\nCB BD phase chopper failure\nCC Feedback sensor A threshold failure\nCD Feedback sensor B threshold failure\nCE Feedback position failure\nCF Feedback interrupt failure\nD0 Sensor threshold failure\nD4 Solenoid short circuit\nD5 Solenoid open circuit\nD6 Solenoid drive fail.\nByte 2 - For Byte 0 = 20, 21, 22, 23\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-038",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 38,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-039",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 39,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n8A Document is still present in the track\n90 General PCB failure\n91 The rear cabinet door unexpectedly opened while\nperforming diagnose command\n92 RON turned off\n93 NVRAM read back failure\n95 No closed loop step feedback\n96 Exhaust fan failure\n98 General power supply failure\n99 28 volts out of spec.\n9A 12 volts out of spec.\n9B Ink-jet drive voltage out of spec.\nB1 Bad left document entry sensor threshold\nB2 Bad right document entry sensor threshold\nB3 Bad REGDOC sensor threshold\nB4 Hardware REGDOC circuit failure\nC0 Stepper motor failure\nC1 Motor drive circuit failure\nC2 Phase A open circuit\nC3 Phase B open circuit\nC4 Phase C open circuit\nC5 Phase D open circuit\nC6 Phase A short circuit\nC7 Phase B short circuit\nC8 Phase C short circuit\nC9 Phase D short circuit",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-040",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 40,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nCA Current regulator failure on phase pair AC\nCB Current regulator failure on phase pair AB\nCC Feedback sensor A threshold failure\nCD Feedback sensor B threshold failure\nCE Feedback position failure\nF1 Bootcode checksum failure\nF3 Internal 256K RAM failure\nF5 External RAM failure\nF9 Transport response time-out\nFA Transport response impossible\nFE Transport software error. CAM motor and transport\nmotor attempting to run at the same time.\nByte 2 - For Byte 0 = 30\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-041",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 41,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n88 No valid font downloaded for encoding\n89 Encoder unavailable. The encoder diagnose has not\nbeen done or has failed.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-042",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 42,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n93 NVRAM read back failure\nA0 General thermal print head failure\nA1 Data read back failure\nA2 Guard circuit failure\nA3 Current sense circuit failure\nA4 Voltage regulator failure\nA5 Thermistor failure\nA6 Temperature too high\nA7 Print element failure\nA8 Portion of thermal print head unusable\nA9 Encoder print head is unusable\nAA Average thermal print head resistance is out of spec.\nAC Thermal print head is not locked into position\nAD CAM motor stall\nAE Too many steps to stall slot\nAF Too many steps to get home\nB0 Bad CAM threshold sensor\nB8 Bad ribbon sensor threshold\nB9 Ribbon step motor failure\nBA No supply spool motion\nC0 Step motor failure - (CAM unusable)\nC1 Motor drive circuit failure\nC2 Phase A open circuit detected\nC3 Phase B open circuit detected\nC4 Phase C open circuit detected\nC5 Phase D open circuit detected\nC6 Phase A short circuit detected\nC7 Phase B short circuit detected\nC8 Phase C short circuit detected\nC9 Phase D short circuit detected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-043",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 43,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nCA Current regulation failure on phase pair AC\nCB Current regulation failure on phase pair BD\nCC Feedback sensor A threshold failure\nCD Feedback sensor B threshold failure\nCE Feedback position failure\nF8 Encoder communication response time-out\nFB Invalid energy/power setting\nFC Unable to calculate burn time\nFE CAM/DOC interrupt contention.\nByte 2 - For Byte 0 = 40, 50\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-044",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 44,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n80 Camera covered before starting lift\n81 Bad bias curve data\n86 Bad camera setup data\n87 Camera setup fault\n90 No white document data for camera setup\n93 NVRAM read back failure",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-045",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 45,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nC0 DSP hardware general integrity test setup\nC1 Communications control port failure\nC2 No transfer request pulse detected\nC3 No end-of-scan pulse\nC4 Bad end-of-scan signal\nD0 Camera general integrity test failure\nD1 Video correction control hardware failure\nD2 Cannot locate lower dog-ear mark\nD3 Cannot locate upper dog-ear mark\nD4 Illumination test failure (green LEDs)\nD5 Illumination test failure (red LEDs)\nD6 White reference noise check failure\nD8 Track bottom failure\nF0 CPU failure\nF1 Internal data memory failure\nF2 Internal program memory failure\nF3 Boot code checksum failure\nF4 Internal time failure\nF5 External 256K DRAM low nibble failure\nF6 External 256K DRAM high nibble failure\nF7 External 256K DRAM byte failure\nF8 External 64K VRAM low nibble failure\nF9 External 64K VRAM high nibble failure\nFA External 64K VRAM byte failure.\nByte 2 - For Byte 0 = 60, 61, 62\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-046",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 46,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-047",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 47,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n80 Camera covered before starting lift\n81 Bad bias curve data\n82 No image data available\n83 Bad x coordinate - example > = 2000\n84 Bad y coordinate - example > = 840\n85 Encryption is not available\n86 Message Authentication Code Generation is not\navailable\n88 Window exceeds 6 square inches (reader window\nonly)\nA0 Encryption chip is not in proper default mode\nA1 Encryption chip does not contain the proper default\nstatus\nA2 Encryption-external master port flag failure\nA3 Encryption-external auxiliary port flag failure\nA4 Encryption-external slave flag failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-048",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 48,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nByte 2 - For Byte 0 = 80, 81, 90, 91\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-049",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 49,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n80 Ink-jet stepper motor failure\n81 Ink-jet failure\n82 Bad ink-jet sensor threshold\n83 Bad ink-jet home sensor\n84 Too many ink-jet power resets (write command)\n85 Y coordinate too high or too low in write command.\nByte 2 - For Byte 0 = C0, C1\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-050",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 50,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n06 Invalid command\n07 Invalid data\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-051",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 51,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n80 Camera covered before starting lift\n81 Bad bias curve data\n82 No image data available\n83 Bad x coordinate - example > = 2000\n84 Bad y coordinate - example > = 840\n88 Zone is larger than 6 square inches\n89 Reader timed out when performing recognition\n8A Unable to recognize requested front\n8B Invalid zone specification\n8C Image type not supported for recognition\n8D Invalid font template selection.\nByte 2 - For Byte 0 = D0\n00 Successful\n01 Device does not exist\n02 Device is not configured for use\n03 Device reset (reload firmware).\n04 Device not opened for use\n05 Device is busy\n06 Invalid command\n07 Invalid data",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-052",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 52,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n08 Invalid data length\n09 Invalid diagnose command\n0A Diagnose command status is bad\n0B Document move in progress\n0C Document jam\n0D Document skewed\n0E Document failed to arrive\n0F Invalid Message checksum\n10 Document is not present\n11 Document is too short\n12 Move failed to complete\n20 Invalid binary file format\n21 Binary file device ID not equal to message device ID\n22 Binary file too big for code space\n23 Last load location is not 0FFFFH\n24 Target hardware is not compatible with code\n25 Firmware checksum failure\n26 No RAM available from 00FF00H to 0FFFFH. Unable\nto allocate interrupt vector space.\n27 Attempt to run device code before download complete\n28 Firmware switch failure. Reload the image processing\nfirmware.\n2C Internal RAM failure\n2D ROM checksum failure\n30 Transport is busy\n31 Document entry sensors unexpectedly blocked.\nDocument jam detected.\n32 Document entry sensors unexpectedly unblocked.\nDocument jam detected.\n33 REGDOC sensor unexpectedly blocked Document\njam detected.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-053",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 53,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\n34 REGDOC sensor unexpectedly unblocked Document\njam detected.\n35 Transport motor stall\n36 Transport unavailable\n38 RON turned off\n39 Bad end-of-scan signal\n3A Exhaust fan failure\n81 Stage 1 of 7732 download is not complete. 7732 MTL\nis resident. You must load the 7732 OS kernel\nsoftware. (unsolicited)\n82 Stage 3 of 7732 download is not complete. 7732\nsystem monitor is resident. You must load the 7732\nsystem monitor software. (unsolicited)\n83 Stage 2 of 7732 download is not complete. 7732 OS\nkernel is resident. You must load the 7732 reader\nrecognition software. (unsolicited)\n84 Front cabinet door is open (unsolicited)\n85 Rear cabinet door is open (unsolicited)\n88 Front cabinet door is closed (unsolicited)\n89 Rear cabinet door is open (unsolicited)\n8A Remove command failure. Document still in track\n91 The load file has an invalid signature\n92 The relocation table for the load file is invalid\n93 The relocation table is too large\n94 The code is not the right size\n95 The file is a SYS file not a LOAD file.\nByte 2 - For Byte 0 = E0\nAC Device not ready\nD0 Sensor threshold failure\nD2 Sensors turned off.\nByte 2 - For Byte 0 = E1\nAD Interlock open\nAE No RON voltage",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-054",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 54,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nByte 2 - For Byte 0 = FE\n01 The file is not a logo file\n02 The logo file could not be opened.\nByte 3\nBit 6, 7 Align-entry sensor\nBit 4, 5 Env-entry sensor (Set to 00 for 5675 sensor not fitted)\nBit 2, 3 Offset sensor\nBit 0, 1 Entry sensor\nNote: Transport sensor states occupy two bits in any given\nbyte to represent the conditions `clear' (00), `blocked'\n(01) and `failed clear' (10).\nByte 4\nBit 6, 7 Leading edge sensor\nBit 4, 5 Env-path exit\nBit 2, 3 Start-print sensor\nBit 0, 1 Align-exit sensor\nNote: Transport sensor states occupy two bits in any given\nbyte to represent the conditions `clear' (00), `blocked'\n(01) and `failed clear' (10).\nByte 5\nBit 7 Aligner motor stalled\nBit 6 Power pocket door closed\nBit 5 Envelope bin present\nBit 4 TI enable\nBit 3 Not used\nBit 2 Shutter closed sensor\nBit 1 Not used\nBit 0 Shutter open sensor",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-055",
    "module": "DOCUMENT PROCESSING MODULE",
    "page": 55,
    "section": "M-DATA",
    "content": "DOCUMENT PROCESSING MODULE\nM-DATA\nByte 6\nBit 7 Main motor stalled\nBit 6 Entry motor stalled\nBit 4, 5 Corrugator solenoid\nBit 2, 3 Cheque divert gate\nBit 0, 1 Envelope divert gate\nNote: The envelope divert gate, cheque divert gate and the\ncorrugator solenoid states are reported in 2 bits with\nthe following meanings: 00 - sensor clear, 01 - sensor\nblocked, 10 - failed with sensor clear, 11 - failed with\nsensor blocked.\nByte 7\nBit 7 Reject bin sensor\nBit 6 Reserved\nBit 5 Pocket B sensor\nBit 4 Pocket A sensor\nBit 3 Not used\nBit 2 Reserved\nBit 1 Pocket B switch\nBit 0 Pocket A switch\nByte 8\nBit 7 Not used\nBit 6 Not used\nBit 5 Not used\nBit 4 Interlock switch, 0 = closed\nBit 3 Interlock switch, 1 = closed\nBit 2 Document registration sensor\nBit 1 Right document entry sensor\nBit 0 Left document entry sensor",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-056",
    "module": "DOOR ACCESS",
    "page": 56,
    "section": "TURNAROUND PLUG",
    "content": "DOOR ACCESS\nTURNAROUND PLUG\nA turnaround plug is required for the door access unit RS232\nturnaround test.\nM-STATUS\n00 No error.\n01 Bad read error.\n02 Time-out error (Open door test).\n03 Communications error (Open door test).\n97 Time-out error (Turnaround test).\n98 Communications error (Turnaround test).\n146 SDC link failure.\nM-DATA\nByte 0\n00 Good\n01 Parity error\n02 Overrun error\n03 Framing error\n04 DTR or DSR time-out\n05 Transmit time-out\n06 Receive time-out.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-057",
    "module": "ENCRYPTOR (BAPE)",
    "page": 57,
    "section": "M-STATUS",
    "content": "ENCRYPTOR (BAPE)\nM-STATUS\n00 No error.\n01 Parity error (NBS only).\n02 Hardware error.\n146 SDC link failure.\nM-DATA\nByte 0\nBits 7-3 Not used\nBit 2=1 Keystore failure.\nBit 1=1 Encryption chip failure\nBit 0=1 Tamper detected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-058",
    "module": "ENCRYPTOR (EKC)",
    "page": 58,
    "section": "KEYBOARD M-STATUS",
    "content": "ENCRYPTOR (EKC)\nKEYBOARD M-STATUS\n00 No error.\nENCRYPTOR M-STATUS\n00 No error.\n01 Parity error.\n02 Hardware error detected during a key or data\ntransmission or during an encryptor operation.\n03 Invalid command, not all keyspaces are closed.\n04 Invalid command, no keyspace open.\n05 Invalid command as keyboard is currently enabled.\n07 Communications failure.\n08 Security Module reset was successful.\n11 Invalid command data.\n12 Data mismatch.\n13 No key loaded in DEU prior to requesting an\nencryption or decryption operation.\n15 Set up failure - key space ID1 already exists and is\nnot a programmer parent with E/D attribute and 17\nkeys.\n16 Invalid keyspace ID format, outside range 0 to 15.\n17 Keyspace already exists.\n18 Keyspace does not exist.\n19 Keyspace ID1 has wrong attribute or class.\n20 Keyspace ID2 has wrong attribute or class.\n22 Invalid keyspace, wrong access right.\n23 Only two RAR access spaces allowed, keyspace not\ncreated.\n24 Secret keyspace creation disabled.\n25 Keyspace is not a parent.\n26 Key ID2 not a keyspace specified or keyspace\nspecified not a child of key ID2 keyspace.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-059",
    "module": "ENCRYPTOR (EKC)",
    "page": 59,
    "section": "M-STATUS",
    "content": "ENCRYPTOR (EKC)\nM-STATUS\n27 Invalid parent format.\n28 Invalid parent ID, keyspace not a parent or keyspace\ndoes not exist.\n29 Parent keyspace is a programmer, can not have\nsecret child.\n30 Key spaces do not match.\n32 Key ID outside maximum range of keys.\n33 Key ID1 has wrong attribute.\n34 Key ID2 has wrong attribute.\n37 Invalid key ID, no PIN encryption allowed.\n38 Invalid key, key does not exist.\n39 Key ID2 does not specify an IV.\n40 Invalid key ID, no key.\n41 Invalid key ID, key may not be exclusively ORed with\nkey from a different keyspace.\n48 Invalid attribute field.\n49 Attribute already in family.\n50 Invalid parameter field\n51 Undefined parameter for keyspace class.\n52 Variation index outside range 01 to 7F hex.\n53 Variation index already in family.\n54 Invalid mode for this function.\n55 Invalid left shift, value out of range.\n56 Invalid length, or length and offset outside range.\n57 Invalid access right.\n58 Invalid POST PIN PAD digit (> 0F hex).\n59 Invalid PRE PIN PAD data length (> 0C hex).\n60 Modulus bit length > 576 or Exponent bit length > 576\nor Modulus bit length <=exponent bit length.\n64 Password does not contain decimal digits.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-060",
    "module": "ENCRYPTOR (EKC)",
    "page": 60,
    "section": "M-STATUS",
    "content": "ENCRYPTOR (EKC)\nM-STATUS\n65 Invalid password, no match.\n66 Keyspace inaccessible, password error count\nexceeded.\n70 PIN verification failed.\n74 Invalid PIN encrypt type function (encryption mode\nchanged).\n75 Key integrity error.\n76 Invalid PIN, no encryption allowed (truncated PIN\ndoes not contain decimal digits).\n97 Timeout error.\n98 Communications error.\n99 TC <> 41, or TRS <> 00 00 00 00, when decrypted.\n146 SDC link failure.\nM-DATA\nByte 0 Command code\nByte 1 USART Status (the current state of the\nUSART):\nBit 7 Data Set Ready (DSR), set when security module has\npassed its level 0.\nBit 6 0\nBit 5 Framing error, set when a valid stop bit is not detected\nat the end of every character\nBit 4 Overrun error, set when a character is not read before\nthe next one becomes available\nBit 3 0\nBit 2 TxEmpty, set when USART has no characters to\ntransmit\nBit 1 RxRdy, set when a character has been received\nBit 0 TxRdy, set when ready to receive a character for\ntransmission",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-061",
    "module": "ENCRYPTOR (EKC)",
    "page": 61,
    "section": "M-DATA",
    "content": "ENCRYPTOR (EKC)\nM-DATA\nByte 2 TX Failures:\nBits 7-2 Not used\nBit 1 TxEmpty not empty\nBit 0 DSR fail\nByte 3 RX Failures:\nBits 7-4 Not used\nBit 3 set = NAKs returned continually.\nBit 2 set = Timeout/rubbish returned continually\nBit 1 set = on receiving a message\nBit 0 set = on receiving a command\nByte 4...\nA string of up to eight bytes of mismatched hexadecimal data\nreturned on an unsuccessful communications echo command.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-062",
    "module": "ENVELOPE DEPOSITORY",
    "page": 62,
    "section": "M-STATUS",
    "content": "ENVELOPE DEPOSITORY\nM-STATUS\n00 No error.\n01 Transport jam.\n02 Transport jam and shutter jammed open.\n03 Transport jam and shutter jammed closed.\n04 Shutter jammed open.\n05 Shutter jammed closed.\n06 Transport sensor failure.\n07 Failure in the inter-processor communications\n11 Depository bin overfill.\n13 Timing disk failure.\n15 Transport motor failure.\n50 Anti fishing sensor not returned.\n51 Motor speed too fast\n52 Print head removed.\n55 Interlock failed\n146 SDC link failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-063",
    "module": "ENVELOPE DEPOSITORY",
    "page": 63,
    "section": "M-DATA",
    "content": "ENVELOPE DEPOSITORY\nM-DATA\nByte 0 Transport Sensors:\nBit 7=1 Bin absent\nBit 6=1 Bin overfill\nBit 5=1 Exit sensor failed\nBit 4=1 A middle sensor failed\nBit 3=1 Entry sensor failed\nBit 2=1 Exit sensor blocked\nBit 1=1 A middle sensor blocked\nBit 0=1 Entry sensor blocked\nNote 1: Bytes 0, 1 and 2 are bit encoded and the conditions\nabove are true when the appropriate bit is high (1).\nNote 2: In byte 0, Bits 3 to 5 combined with bits 0 to 2\nindicate when a sensor failure condition occurs\nand whether the sensor failed indicating blocked\n(indicated something that was not there), or\nindicating clear (failed to detect something that\nwas there).\nByte 1 Shutter Sensors:\nBits 7-2  Not used\nBit 1=1 Jammed open\nBit 0=1 Jammed shut\nByte 2\nBit 7=1 Bin overfill\nBit 6  Not used\nBit 5  Not used\nBit 4=1 Too many dots printed, printhead is near end of life\nBits 3-0 Not used",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-064",
    "module": "ENVELOPE DEPOSITORY",
    "page": 64,
    "section": "M-DATA",
    "content": "ENVELOPE DEPOSITORY\nM-DATA\nByte 3 Anti-fishing sensor:\n00 Sensor blocked (transport clear)\n01 Sensor clear (transport blocked)\n02 Sensor failed indicating blocked\nByte 4 Shutter open sensor:\n00 Sensor clear\n01 Sensor blocked\n02 Sensor failed indicating clear\nByte 5 Shutter closed sensor\n(Sensor states same as for Byte 4)\nByte 6 1st (entry) transport sensor\n(Sensor states same as for Byte 4)\nByte 7 2nd (middle) transport sensor\n(Sensor states same as for Byte 4)\nByte 8 3rd (middle) transport sensor (at-print)\n(Sensor states same as for Byte 4)\nByte 9 4th transport sensor (exit)\n(Sensor states same as for Byte 4)\nByte 10 Timing disk sensor\n(Sensor states same as for Byte 4)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-065",
    "module": "ENVELOPE DEPOSITORY TI",
    "page": 65,
    "section": "M-STATUS",
    "content": "ENVELOPE DEPOSITORY TI\nM-STATUS\n00 Good\nM-DATA\n00 TI on, bin in\n01 TI on, bin out\n02 TI off, bin in\n03 TI off, bin out.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-066",
    "module": "ENVELOPE DISPENSER",
    "page": 66,
    "section": "M-STATUS",
    "content": "ENVELOPE DISPENSER\nM-STATUS\n00 No error.\n01 Transport jam before exit sensor.\n02 Transport jam at exit sensor.\n03 Exit sensor failure.\n04 Bin low sensor failure.\n05 Timing disk sensor failure.\n06 Bin is low and failed to present, EMPTY.\nM-DATA\nByte 0 State of bin low sensor:\n00 Clear (low)\n01 Blocked (not low)\n02 Failed, indicating clear for exit and bin low sensors or\nfailed for timing disk\nByte 1 State of exit sensor\n(Status is the same as for Byte 0)\nByte 2 State of timing disk sensor\n(Status is the same as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-067",
    "module": "GRAPHICS/VIDEO",
    "page": 67,
    "section": "M-STATUS",
    "content": "GRAPHICS/VIDEO\nM-STATUS\n00 No error\n02 Video disk player not ready\n03 Player not responding to commands\n04 Video player hardware or interface fault\n05 Graphics display adapter fault\n06 Invalid frame number\n07 Illegal video command\n08 Invalid command\n09 End of disc\n10 Receive error\n11 Frame cannot be found due to drop-outs\n12 Firmware does not recognize data sent by player\n14 Command cannot be performed, player not activated\n16 Graphics image file not found\n17 Graphics image file format invalid\n18 Graphics image file too big\n19 Video not locked\n20 No video signal\n22 Font not loaded\n23 Font library not found\n24 Palette file not found\n25 Palette file format invalid\n27 Mixer parameters error\n28 Mixer missing",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-068",
    "module": "GRAPHICS/VIDEO",
    "page": 68,
    "section": "M-STATUS",
    "content": "GRAPHICS/VIDEO\nM-STATUS\n29 Font library invalid\n30 Mixer parameter file error\n31 Not enough onboard memory\n32 Animation file error\n33 Command not supported\n34 Too many echo fields\n35 File write protected\n64 Section play timeout\n65 Disk read error on picture download\n66 Disk write error\n146 SDC link failure",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-069",
    "module": "INDICATORS",
    "page": 69,
    "section": "TURNAROUND PLUG",
    "content": "INDICATORS\nTURNAROUND PLUG\nTurnaround plug A/B (AT&T Part No. 445-0593125) is required\nfor the edge of board turnaround test.\nIN-SERVICE, REMOTE STATUS, REMOTE RELAY,\nFACIA LIGHT M-STATUS\n00 No error.\n03 Error in turnaround test\n146 SDC link failure.\nIN-SERVICE, REMOTE STATUS, REMOTE RELAY,\nFACIA LIGHT M-DATA (FOR M-STATUS = 03)\nByte 0 Turnaround test state of I/O line 0:\n30 Good\n31 Stuck high\n32 Stuck low\nByte 1 Turnaround test state of I/O line 1:\n(Status is the same as for Byte 0)\nByte 2 Turnaround test state of I/O line 2:\n(Status is the same as for Byte 0)\nByte 3 Turnaround test state of I/O line 3:\n(Status is the same as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-070",
    "module": "INDICATORS",
    "page": 70,
    "section": "M-DATA",
    "content": "INDICATORS\nM-DATA\nByte 4 Turnaround test state of I/O line 4:\n(Status is the same as for Byte 0)\nByte 5 Turnaround test state of I/O line 5:\n(Status is the same as for Byte 0)\nByte 6 Turnaround test state of I/O line 6:\n(Status is the same as for Byte 0)\nByte 7 Turnaround test state of I/O line 7:\n(Status is the same as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-071",
    "module": "INDICATORS",
    "page": 71,
    "section": "MEDIA ENTRY TURNAROUND PLUG",
    "content": "INDICATORS\nMEDIA ENTRY TURNAROUND PLUG\nTurnaround plug C (AT&T Part No. 445-0596570) is required.\nMEDIA ENTRY M-STATUS\n00 Good.\n03 Error in turnaround test\n146 SDC link failed\nMEDIA ENTRY M-DATA (For M-STATUS = 03)\nByte 0 Turnaround test state of input line 0:\n30 Good\n31 Stuck high\n32 Stuck low\nByte 1 Turnaround test state of input line 1:\n(Status is the same as for Byte 0)\nByte 2 Turnaround test state of output line 0:\n(Status is the same as for Byte 0)\nByte 3 Turnaround test state of output line 1:\n(Status is the same as for Byte 0)\nByte 4 Turnaround test state of output line 2:\n(Status is the same as for Byte 0)\nByte 5 Turnaround test state of output line 3:\n(Status is the same as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-072",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 72,
    "section": "M-STATUS",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-STATUS\n00 No error.\n01 Blank track.\n02 Track not supported.\n03 Read error.\n04 Write error.\n05 No card in reader at start of command.\n06 Card removed by user during capture.\n07 Shutter jammed open.\n08 Shutter switch failure detected.\n09 Error recovery successful.\n10 Shutter jammed closed.\n11 Card jam.\n12 Card captured after unsuccessful eject.\n13 Possible customer tampering.\n14 Too many consecutive read errors or blank tracks on\nany track.\n15 Too many consecutive write errors.\n16 Too many consecutive card jams.\n17 Too many consecutive shutter jammed closed.\n18 Card jam during capture.\n19 Too many invalid cards.\n20 Device still inoperative.\n21 No card entered during cleaning cycle test.\n22 Speed out of specification (fast).\n23 Speed within +3%.\n24 Speed within +-1%.\n25 Speed within -3%.\n26 Speed out of specification (slow).\n27 Invalid card detected (Diagnostics only).\n33 CIM services test failed.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-073",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 73,
    "section": "M-STATUS",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-STATUS\n35 Error in track 3 data.\n37 CROPF feature not supported.\n38 LFCC bin full soon/full\n40 LFCC bin removed/not configured.\n41 CROPF feature failure.\n50 Card not in SCRW stage position\n51 Smart card stopper pin or contacts lowered, unable to\ncapture\n52 Invalid smart card command code error\n53 Invalid smart card command data error\n54 SCIF not configured/not responding\n55 SCIF response timeout exceeded\n56 Card reader is in SCRW mode (Diagnostics only)\n57 Invalid smart card response length\n64 Invalid SCIF command code\n65 Invalid SCIF command format\n66 No smart card encryptor response error\n67 Invalid key ID\n68 Invalid key type\n69 Invalid parent key type\n70 Invalid key - does not exist\n71 Invalid password - not decimal\n72 Invalid password - no match\n73 Key integrity error\n74 Key parity error\n75 Invalid data format\n76 Stopper pin failure\n77 Contact unit failure\n78 Card movement failure\n79 Smart card switch off failure",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-074",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 74,
    "section": "M-STATUS",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-STATUS\n80 Smart card removed error\n81 No smart card response\n82 Smart card transmission error\n83 Smart card switched off\n84 Illegal card type/parameter\n85 Power up time exceeded\n86 ANSI X9.8 pin block error\n87 CIM self test failed.\n88 CIM security module defective\n89 CIM security module communication failure.\n90 CIM interface board defective.\n91 CIM interface board communications failure.\n146 SDC link failure\nM-DATA\nByte 0\n00 Reset\n01 Accept\n02 Read\n03 Write\n04 Determine reader state\n05 Eject\n06 Capture\n07 Disable\n08 Speed test\n09 Shutter/sensor test\n0A Cleaning cycle test\n0B Card insertion\n0C Card removal\n0D Card detection",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-075",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 75,
    "section": "M-DATA",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-DATA\n0E CIM verify\n0F CIM turnaround\n10 CIM service test\n11 CIM self test\n20 Battery/relay test\n28 Write buffer\n29 Write card\n70 SCIF Command\nByte 1\nBit 7=1 Write error (Invalid data)\nBit 6=1 Write error (Comms fail)\nBit 5=1 Read after write error\nBit 4=1 Read error (Comms fail)\nBit 3=1 Read error (Parity or LRC)\nBit 2=1 Track 3\nBit 1=1 Track 2\nBit 0=1 Track 1\nNote: Bits 3 to 6 of byte 1 will be set for any detected\noccurrence of the error, independent of successful\nretries.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-076",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 76,
    "section": "M-DATA",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-DATA\nByte 2 All commands except battery/relay test\nBit 7=1 Long card detected\nBit 6=0 Always\nBit 5=1 Card jam during capture\nBit 4=1 Card jam in reverse direction (towards shutter)\nBit 3=1 Card jam in forward direction (towards capture bin)\nBit 2=1 Shutter switch malfunction\nBit 1=1 Shutter jammed closed\nBit 0=1 Shutter jammed open\nNote: Bits 0 to 7 of byte 2 will be set for any detected\noccurrence of the condition, independent of\nsuccessful\nerror recovery.\nByte 2 Battery/relay test only\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=1 Relay 2 failure\nBit 1=1 Relay 1 failure\nBit 0=1 Battery low",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-077",
    "module": "MCR/MCRW/CIM 86/SCRW",
    "page": 77,
    "section": "M-DATA",
    "content": "MCR/MCRW/CIM 86/SCRW\nM-DATA\nByte 3\nBit 7=0 Unused.\nBit 6=1 LFCC bin full soon/full\nBit 5=1 Width switch blocked\nBit 0=1 PD1 blocked\nByte 4\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=0 Always\nBit 1=1 PD5/6 (1=stopper pin/contacts down)\nBit 0=1 PD7 blocked",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-078",
    "module": "MCR/MCRW TI (CARD CAPTURE BIN SENSOR)",
    "page": 78,
    "section": "M-STATUS",
    "content": "MCR/MCRW TI (CARD CAPTURE BIN SENSOR)\nM-STATUS\n00 Good\nM-DATA\nByte 0\n01 TI reporting enabled\n02 TI reporting disabled\nByte 1\n01 LFCC bin inserted\n02 LFCC bin removed.\nNote: The above M-DATA is returned in response to a\nDiagnostic Read TI Status Command only.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-079",
    "module": "MSR TRACK 1,2/2,3 (DIP)",
    "page": 79,
    "section": "M-STATUS",
    "content": "MSR TRACK 1,2/2,3 (DIP)\nM-STATUS\n00 No error.\n01 Blank track.\n02 Track not supported.\n03 Read error (Parity, LRC, no end sentinel).\n05 No data available.\n146 SDC link failure.\nM-DATA\nByte 0\n00 Reset command\n01 Accept\n02 Read\n04 Determine reader state\n07 Disable\n0A Cleaning cycle\n0B Card removal\n0C Not used\n0D Card removal/card closed rear switch\nByte 1\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=1 Read error (Parity/LRC/End sentinel)\nBit 2=1 Track 3\nBit 1=1 Track 2\nBit 0=1 Track 1",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-080",
    "module": "MSR TRACK 1,2/2,3 (DIP)",
    "page": 80,
    "section": "M-DATA",
    "content": "MSR TRACK 1,2/2,3 (DIP)\nM-DATA\nByte 2\n00 Always\nByte 3\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=0 Always\nBit 1=1 Front Switch (FRS) blocked\nBit 0=1 Rear Switch (RES) blocked",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-081",
    "module": "MSR TRACK 1,2 (SWIPE)",
    "page": 81,
    "section": "M-STATUS",
    "content": "MSR TRACK 1,2 (SWIPE)\nM-STATUS\n00 No error.\n01 Blank track.\n02 Track not supported.\n03 Read error - Parity error.\n05 No data available.\n95 RS-232 communications error.\nM-DATA\nByte 0\n00 Reset command\n01 Accept\n02 Read\n04 Determine reader state\n07 Disable\n09 Shutter/Sensor test\nOA Cleaning Cyle\nOB Card swiped and fully removed\nOC Not used\nOD Card detected being swiped\n13 Turnaround test",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-082",
    "module": "MSR TRACK 1,2 (SWIPE)",
    "page": 82,
    "section": "M-DATA",
    "content": "MSR TRACK 1,2 (SWIPE)\nM-DATA\nByte 1\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=1 Read error (Parity/LRC/End sentinel)\nBit 2 Not used\nBit 1=1 Track 2\nBit 0=1 Track 1\nByte 2\n00 Always\nByte 3\n00 Always",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-083",
    "module": "NIGHTSAFE (BASIC AND ENHANCED)",
    "page": 83,
    "section": "M-STATUS",
    "content": "NIGHTSAFE (BASIC AND ENHANCED)\nM-STATUS\n00 Bag drop switch is open.\n01 Bag drop switch is closed.\n02 Deposit not done error and bag drop switch is open.\n03 Error in turnaround test.\nM-DATA\nOnly returned for the enhanced version of the Nightsafe\nDepository.\nByte 0 All commands except turnaround test:\nBit 1=0 Bag drop switch open\nBit 1=1 Bag drop switch closed.\nBit 0=0 Door closed\nBit 0=1 Door open\nNote: For M-STATUS = 03, the turnaround tests for the\nmiscellaneous interface devices are run from the\nINDICATORS menu.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-084",
    "module": "OPERATOR PANEL",
    "page": 84,
    "section": "INDICATORS M-STATUS",
    "content": "OPERATOR PANEL\nINDICATORS M-STATUS\n00 No error.\nINDICATORS M-DATA\nNone\nMODE SWITCH M-STATUS\n00 No error.\nMODE SWITCH M-DATA\n30 Switch closed.\n31 Switch open.\nBASIC OPERATOR PANEL KEYBOARD M-STATUS\n00 No error.\n146 SDC link failure.\nBASIC OPERATOR PANEL KEYBOARD M-DATA\nThe Key Detect test returns the three-digit decimal numbers\nshown in the following figure:\n000 001 002 003 004\n016 017 018 019 020\n032 033 034 035 036\n048 049 050 051 052\nBASIC OPERATOR PANEL DISPLAY M-STATUS\n00 No error.\n146 SDC link failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-085",
    "module": "OPERATOR PANEL",
    "page": 85,
    "section": "BASIC OPERATOR PANEL DISPLAY M-DATA",
    "content": "OPERATOR PANEL\nBASIC OPERATOR PANEL DISPLAY M-DATA\nNone\nENHANCED OPERATOR PANEL KEYBOARD M-\nSTATUS\n00 No error.\n01 Controller error.\n02 ROM missing.\n146 SDC link failure.\nENHANCED OPERATOR PANEL KEYBOARD M-DATA\nThe Key Detect test returns the three-digit decimal numbers\nshown in the following figure:\nLeft\nFDK\n16-key\nKeyboard\nRight\nFDK\n193 194 195        196 198  197\n201 202 203        204 206  205\n209 210 211        212 214  213\n217 218 219        220 222  221\nENHANCED OPERATOR PANEL DISPLAY M-STATUS\n00 No error.\n01 Controller error\n02 Character ROM missing\n146 SDC link failure.\nENHANCED OPERATOR PANEL DISPLAY M-DATA\nNone",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-086",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 86,
    "section": "STATEMENT PRINTER M-STATUS",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nSTATEMENT PRINTER M-STATUS\n00 Operation successful.\n01 Mechanical jam.\n02 Communications error.\n03 Not used.\n04 Black mark error.\n05 Media jam (Fatal).\n05 Exit sensor error (Warning).\n06 Not used.\n07 Paper out.\n08 Ribbon needs replaced now (Fatal).\n08 Ribbon needs replaced soon (Warning).\n09 Knife needs replaced soon.\n10 Printhead needs replaced now (Fatal).\n10 Printhead needs replaced soon (Warning).\n11 Printer left open.\n12 Shutter jammed open.\n13 Shutter jammed closed.\n16 Capture jam.\n17 Media removed by customer during capture.\n18 Media stuck in throat, unable to pull into printer -\npossible customer tampering.\n19 No paper present at start of command.\n20 Printer malfunction - media present.\n21 Bin overfill.\n22 Print attempted beyond end of media.\n23 Printer fatal.\n30 Illegal media.\n36 Capture bin full\n146 SDC link failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-087",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 87,
    "section": "STATEMENT PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nSTATEMENT PRINTER M-DATA\nByte 0 Status and Sensors:\nBit 7=0 Always\nBit 6=1 Fault\nBit 5=0 Always\nBit 4=1 Exit sensor blocked\nBit 3=1 Paper out status\nBit 2=1 Black mark at sensor\nBit 1=1 Paper low status\nBit 0=0 Always\nByte 1 Command or Phase:\n00 Reset\n00 Report tally mnemonics (Diagnostics)\n01 Action print stream\n02 Special print\n03 Not used\n04 Exercise mechanism (Diagnostics)\n05 Not used\n06 Eject\n07 Capture\n08 Determine/Disable\n09 Not used\n10 Media removal",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-088",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 88,
    "section": "STATEMENT PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nSTATEMENT PRINTER M-DATA\nByte 2 Status and Sensors:\nBit 7=0 Always\nBit 6=1 Comms error\nBit 5=1 No document\nBit 4=1 Knife jam\nBit 3=1 Head jam\nBit 2=1 Positioned at last line\nBit 1=1 Mechanical jam\nBit 0=1 Media jam\nByte 3 Status:\nBit 7=1 Printer RAM failure\nBit 6=1 Printer ROM failure\nBit 5=1 Media jam during capture\nBit 4=1 Media jam towards shutter\nBit 3=1 Media jam towards capture bin\nBit 2=1 Shutter switch malfunction\nBit 1=1 Shutter jammed closed\nBit 0=1 Shutter jammed open\nByte 4 Sensors:\nBit 7=1 Shutter open sensor covered\nBit 6=1 Shutter closed sensor covered\nBit 5=1 Transport open\nBit 4=1 Print unit open\nBit 3=1 Capture bin NOT empty\nBit 2=1 Paper out detected\nBit 1=1 Paper low (X13) detected\nBit 0=1 Black mark (X14) detected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-089",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 89,
    "section": "STATEMENT PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nSTATEMENT PRINTER M-DATA\nByte 5 Sensors (Statement):\nBit 7=0 Always\nBit 6=1 Platen roller raised\nBit 5=1 Printhead raised\nBit 4=1 Magnetic stripe pressure plate raised\nBit 3=0 Always\nBit 2=1 Printhead at right side\nBit 1=1 Printhead at left side\nBit 0=1 Knife at home position\nByte 6 Sensors:\nBit 7=0 Always\nBit 6=1 Media transport (X9) sensor covered\nBit 5=1 Media printhead sensor (X11) covered\nBit 4=1 Platen guide rear sensor (X16) covered\nBit 3=1 Media printhead sensor (X10) covered\nBit 2=1 Platen guide front sensor (X15) covered\nBit 1=1 Media feed sensor (X12) covered\nBit 0=1 Media capture sensor (X17) covered\nByte 7 Sensors:\nBit 7=1 Media skew sensor (X7) covered\nBit 6=1 Media skew sensor (X6) covered\nBit 5=1 Media exit sensor (X2) covered\nBit 4=1 Media exit sensor (X4) covered\nBit 3=1 Media exit sensor (X3) covered\nBit 2=1 Media exit sensor (X1) covered\nBit 1=1 Media exit sensor (X5) covered\nBit 0=1 Media transport sensor (X8) covered",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-090",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 90,
    "section": "PASSBOOK PRINTER M-STATUS",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nPASSBOOK PRINTER M-STATUS\n00 Operation successful.\n01 Blank track.\n02 Track not supported.\n03 Read error.\n04 Write error.\n05 No book in reader at start of command.\n06 Error recovery successful.\n07 Jam.\n08 Too many consecutive read errors.\n09 Too many consecutive write errors.\n10 Too many consecutive jams.\n11 Device inoperative.\n12 Format error.\n13 Communications error.\n14 Passbook jammed in throat - possible customer\ntampering.\n15 Passbook jammed - unable to capture.\n16 Shutter jammed open.\n17 Shutter jammed closed.\n20 Passbook removed by customer during capture.\n22 Ribbon needs replaced soon.\n23 Printhead needs replaced soon.\n24 Optical scan segment (barcode) error.\n25 Ribbon needs replaced now.\n26 Printhead needs replaced now.\n27 Capture bin overfill.\n28 Mechanical jam.\n29 Printer open.\n30 Illegal media.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-091",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 91,
    "section": "PASSBOOK PRINTER M-STATUS",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nPASSBOOK PRINTER M-STATUS\n31 Blank page.\n32 Scanner communications error.\n36 Capture bin full.\n146 SDC link failure.\nPASSBOOK PRINTER M-DATA\nByte 0 Command or Phase:\n00 Reset\n01 Accept\n02 Read\n03 Write\n04 Determine state\n05 Eject\n06 Print\n07 Disable\n08 Define passbook\n09 Not used\n0A Page number\n0B Check line\n0C Report configuration\n0D Report definition\n0E Passbook detection\n0F Passbook insertion\n10 Passbook removal\n11 Exercise mechanism\n14 Capture\n15 Multiple line print",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-092",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 92,
    "section": "PASSBOOK PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nPASSBOOK PRINTER M-DATA\n17 Define scan\n18 Define magnetics\n1A Line scan\nByte 1 MAG R/W and Comms Status:\nBit 7=1 Write error\nBit 6=1 Comms error\nBit 5=1 Read after write error\nBit 4=1 Read error\nBit 3=1 Olivetti track\nBit 2=1 ISO track\nBit 1=1 IBM track\nBit 0=1 DIN track\nNote: Bits 4 to 7 of byte 1 will be set for any detected\noccurrence of the error, independent of successful\nretries.\nByte 2\n0 Always\nByte 3 Printer Status:\nBit 7=1 Read/Write error\nBit 6=1 Blank track\nBit 5=1 No passbook\nBit 4=1 Passbook jam\nBit 3=1 Passbook fully inserted\nBit 2=0 Always\nBit 1=1 Mechanical jam\nBit 0=1 Almost end of passbook",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-093",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 93,
    "section": "PASSBOOK PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nPASSBOOK PRINTER M-DATA\nByte 4 Jam Status:\nBit 7=1 Printer RAM failure\nBit 6=1 Printer ROM failure\nBit 5=1 Passbook jam during capture\nBit 4=1 Passbook jam towards shutter\nBit 3=1 Passbook jam towards capture bin\nBit 2=1 Shutter switch malfunction\nBit 1=1 Shutter jammed closed\nBit 0=1 Shutter jammed open\nByte 5 Sensors:\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=1 Shutter open\nBit 1=0 Always\nBit 0=1 Throat sensors blocked\nByte 6 Sensors:\nBit 7=1 Shutter open sensor covered\nBit 6=1 Shutter closed sensor covered\nBit 5=1 Transport open\nBit 4=1 Print unit open\nBit 3=1 Capture bin NOT empty\nBit 2=1 Paper out detected\nBit 1=1 Paper low detected\nBit 0=1 Black mark detected",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-094",
    "module": "COMBINED STATEMENT/PASSBOOK PRINTER",
    "page": 94,
    "section": "PASSBOOK PRINTER M-DATA",
    "content": "COMBINED STATEMENT/PASSBOOK PRINTER\nPASSBOOK PRINTER M-DATA\nByte 7 Sensors:\nBit 7=0 Always\nBit 6=1 Platen roller raised\nBit 5=1 Printhead raised\nBit 4=1 Magnetic stripe pressure plate raised\nBit 3=0 Always\nBit 2=1 Printhead at right side\nBit 1=1 Printhead at left side\nBit 0=1 Knife at home position\nByte 8 Sensors:\nBit 7=0 Always\nBit 6=1 Media transport sensor (X9) covered\nBit 5=1 Media printhead sensor (X11) covered\nBit 4=1 Platen guide rear sensor (X16) covered\nBit 3=1 Media printhead sensor (X10) covered\nBit 2=1 Platen guide front sensor (X15) covered\nBit 1=1 Paper feed sensor (X12) covered\nBit 0=1 Media capture sensor (X17) covered\nByte 9 Sensors:\nBit 7=1 Media skew sensor (X7) covered\nBit 6=1 Media skew sensor (X6) covered\nBit 5=1 Media exit sensor (X2) covered\nBit 4=1 Media exit sensor (X4) covered\nBit 3=1 Media exit sensor (X3) covered\nBit 2=1 Media exit sensor (X1) covered\nBit 1=1 Media exit sensor (X5) covered\nBit 0=1 Media transport sensor (X8) covered",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-095",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 95,
    "section": "TURNAROUND PLUG",
    "content": "PAGE TURNING PASSBOOK PRINTER\nTURNAROUND PLUG\nM-STATUS\n00 Operation successful\n01 Blank track\n02 Track not supported\n03 Read error\n04 Write error\n05 No passbook in reader at start of command\n06 Error recovery successful\n07 Passbook jam\n08 Too many consecutive read errors\n09 Too many consecutive write errors\n10 Too many consecutive passbook jams\n11 Device inoperative\n12 Format error\n13 RS-232 communications error\n14 Passbook jammed in throat - possible customer\ntampering\n15 Book jammed - unable to capture\n20 Book removed by customer during capture\n22 Ribbon needs to be replaced soon\n23 Printhead needs to be replaced soon\n24 Barcode error",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-096",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 96,
    "section": "M-STATUS",
    "content": "PAGE TURNING PASSBOOK PRINTER\nM-STATUS\n25 Ribbon needs to be replaced now\n26 Printhead needs to be replaced now\n27 Capture bin overfill\n28 Mechanical jam\n29 Printer open\n31 Blank page\n36 Capture bin full\n37 Page turn error\n38 Too many consecutive page turn errors\n39 Page turn passbook guide jammed open\n40 Page turn passbook guide jammed closed\n41 Main electronics board failure\n42 Magnetic electronics board failure\n43 Magnetic board communication error\n44 Book present\n45 Adjust data lost\n46 Printhead fire error\nM-DATA\nByte 0 Command or Phase:\n00 Reset\n01 Accept\n02 Read\n03 Write\n04 Determine State\n05 Eject\n06 Print\n07 Disable\n08 Define Document\n09 Not used",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-097",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 97,
    "section": "M-DATA",
    "content": "PAGE TURNING PASSBOOK PRINTER\nM-DATA\n0A Page Number\n0B Check Line\n0C Report Configuration\n0D Report Definition\n0E Book Detection\n0F Book Insertion\n10 Book Removal\n11 Exercise Mechanism\n12 Not Used\n13 Not Used\n14 Capture\n15 Multiple Line Print\n16 Not Used\n17 Define Scan\n18 Define Magnetics\n19 Not Used\n1A Line Scan\n1B Page Turn Forward\n1C Page Turn Backward\nByte 1 MAG Read/Write Status:\nBit 7=0 always\nBit 6=0 always\nBit 5=0 always\nBit 4=0 always\nBit 3=0 always\nBit 2=1 for ISO track\nBit 1=1 for IBM track\nBit 0=1 for DIN track",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-098",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 98,
    "section": "M-DATA",
    "content": "PAGE TURNING PASSBOOK PRINTER\nM-DATA\nByte 2\nHigh byte of printer firmware error code as received by the\ndriver - Refer to SAMM.\nByte 3\nLow byte of printer firmware error code as received by the driver\n- Refer to SAMM.\nByte 4\nPrinter firmware subsystem command code as received by the\ndriver. This code relates to the firmware command executing\nwhen the error occurred except in the case of firmware error\ncodes 0780, 0781, 0782, and 0783, when Byte 4 qualifies the\nerror. Refer to SAMM\nByte 5 Sensors snapshot when firmware error occurred:\nBit 7 SN24 (Inserted Media Width)\nBit 6 SN32 (Media At Mid Transport Position)\nBit 5 SN8 (Media In Transport)\nBit 4 SN5 (Turn Page Position)\nBit 3 SN4 (Line Find Position)\nBit 2 SN3 (Print Position)\nBit 1 SN2 (Mag Stripe Read/Write Position)\nBit 0 SN1 (Media Insertion)\nByte 6 Sensor values at end of command:\nBit 7=0 always\nBit 6=0 always\nBit 5=0 always\nBit 4 Media at turn page position SN5\nBit 3 Media at line find position SN4\nBit 2 Media at print position SN3\nBit 1 Media at magnetic head position SN2\nBit 0 Media insertion sensor SN1 covered",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-099",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 99,
    "section": "M-DATA",
    "content": "PAGE TURNING PASSBOOK PRINTER\nM-DATA\nByte 7 Sensor values at end of command:\nBit 7 Mid platen position sensor SN18 covered\nBit 6 Platen position sensor 1 SN17 (See Table below)\nBit 5 Printhead left home position SN15\nBit 4 Printhead right home position SN14\nBit 3=0 always\nBit 2=0 always\nBit 1=0 always\nBit 0=0 always\nByte 8 Sensor values at end of command:\nBit 7 Magnetic head left home position SN28\nBit 6 Magnetic head right home position SN27\nBit 5 Turn page passbook guide open SN26\nBit 4 Turn page roller middle position SN25\nBit 3 Platen position sensor 2 SN22 (See Table below)\nBit 2 Turn page timing sensor SN21 covered\nBit 1=0 always\nBit 0 Platen home position sensor SN19.\nByte 9 Sensor values at end of command:\nBit 7=0 always\nBit 6=0 always\nBit 5=0 always\nBit 4=0 always\nBit 3 Media at mid transport position SN32\nBit 2 Capture bin not empty SN31\nBit 1 Magnetic plate closed SN30\nBit 0 Magnetic encoder covered SN29",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-100",
    "module": "PAGE TURNING PASSBOOK PRINTER",
    "page": 100,
    "section": "M-DATA",
    "content": "PAGE TURNING PASSBOOK PRINTER\nM-DATA\nByte 10 Sensor values at end of command:\nBit 7 Media at width sensor SN24\nBit 6 Turn page book guide closed SN23\nBit 5 Passbook alignment covered SN46\nBit 4 Print unit open SN45\nBit 3=0 always\nBit 2=0 always\nBit 1=0 always\nBit 0=0 always.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-101",
    "module": "RECEIPT AND JOURNAL PRINTERS",
    "page": 101,
    "section": "M-STATUS",
    "content": "RECEIPT AND JOURNAL PRINTERS\nM-STATUS\n00 No error.\n01 Head jam/Knife jam.\n03 Black mark error.\n04 Not used.\n05 Paper out.\n07 Paper not loaded or paper jam before transport.\n08 Communications error.\n09 Printer open.\n10 Ribbon needs replaced soon.\n11 Printhead needs replaced soon.\n12 Knife needs replaced soon.\n13 Ribbon needs replaced now.\n14 Printhead needs replaced now.\n15 Sideways communications error.\n16 Eject jam.\n146 SDC link failure.\nM-DATA\nByte 0\nBit 7=0 Always\nBit 6=1 Fault status\nBit 5=0 Always\nBit 4=1 Exit sensor (covered)\nBit 3=1 Paper out sensor (active)\nBit 2=1 Black mark sensor (covered)\nBit 1=1 Paper low sensor (active)\nBit 0=0 Always",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-102",
    "module": "RECEIPT AND JOURNAL PRINTERS",
    "page": 102,
    "section": "M-DATA",
    "content": "RECEIPT AND JOURNAL PRINTERS\nM-DATA\nByte 1\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Transport sensor (home) (not thermal printer)\nBit 4=1 Printhead sensor (home) (not thermal printer)\nBit 3=1 Unit open sensor (open)\nBit 2=1 Paper not loaded\nBit 1=1 Paper jam sensor (covered)\nBit 0=0 Knife sensor (open)\nByte 2\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=1 Communications failure status\nBit 2=1 Controller RAM error status\nBit 1=1 Controller ROM error status\nBit 0=1 Interface ROM/RAM error status\nByte 3\nBit 7=0 Always.\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=1 Failed to detect black mark status\nBit 1=1 Paper jam status\nBit 0=1 Knife jam status",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-103",
    "module": "STATEMENT ONLY PRINTER",
    "page": 103,
    "section": "M-STATUS",
    "content": "STATEMENT ONLY PRINTER\nM-STATUS\nBuncher responses returned when configured.\n00 Operation successful.\n01 Mechanical jam.\n02 Communications error.\n04 Black mark error.\n05 Media jam (Fatal).\n05 Exit sensor error (Warning).\n07 Paper out.\n08 Ribbon needs replaced now (Fatal).\n08 Ribbon needs replaced soon (Warning).\n09 Knife needs replaced soon.\n10 Printhead needs replaced now (Fatal).\n10 Printhead needs replaced soon (Warning).\n11 Printer left open.\n16 Capture jam.\n17 Media removed by customer during capture.\n18 Media stuck in throat, unable to pull into printer -\npossible customer tampering.\n19 No paper present at start of command.\n20 Printer malfunction - paper present.\n21 Bin overfill.\n22 Print attempted beyond end of media.\n23 Printer fatal.\n33 Buncher communications failure.\n34 Clamp drive jammed open.\n35 Clamp drive jammed closed.\n36 Capture bin full.\n146 SDC link failure.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-104",
    "module": "STATEMENT ONLY PRINTER",
    "page": 104,
    "section": "M-DATA",
    "content": "STATEMENT ONLY PRINTER\nM-DATA\nByte 0 Status and Sensors:\nBit 7=0 Always\nBit 6=1 Fault\nBit 5=0 Always\nBit 4=1 Exit sensor blocked\nBit 3=1 Paper out status\nBit 2=1 Black mark at sensor\nBit 1=1 Paper low status\nBit 0=0 Always\nByte 1 Command or Phase:\n00 Reset\n00 Report tally mnemonics (Diagnostics)\n01 Action print stream\n02 Special print\n04 Exercise mechanism (Diagnostics)\n06 Eject\n07 Capture\n08 Determine/Disable\n10 Media removal\nByte 2 Status and Sensors:\nBit 7=1 Buncher comms error\nBit 6=1 Comms error\nBit 5=1 No document\nBit 4=1 Knife jam\nBit 3=1 Head jam\nBit 2=1 Positioned at last line\nBit 1=1 Mechanical jam\nBit 0=1 Media jam",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-105",
    "module": "STATEMENT ONLY PRINTER",
    "page": 105,
    "section": "M-DATA",
    "content": "STATEMENT ONLY PRINTER\nM-DATA\nByte 3 Status:\nBit 7=1 Printer RAM failure\nBit 6=1 Printer ROM failure\nBit 5=1 Media jam during capture\nBit 4=1 Media jam towards shutter\nBit 3=1 Media jam towards capture bin\nBit 2=0 Always\nBit 1=0 Always\nBit 0=0 Always\nByte 4 Sensors:\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=1 Print unit open\nBit 3=1 Capture bin NOT empty\nBit 2=1 Paper out detected\nBit 1=1 Paper low (X13) detected\nBit 0=1 Black mark (X14) detected\nByte 5 Sensors (Statement):\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=1 Printhead at right side\nBit 1=1 Printhead at left side\nBit 0=1 Knife at home position",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-106",
    "module": "STATEMENT ONLY PRINTER",
    "page": 106,
    "section": "M-DATA",
    "content": "STATEMENT ONLY PRINTER\nM-DATA\nByte 5 Sensors (Buncher):\nBit 7=1 Clamp drive jammed closed\nBit 6=1 Clamp drive jammed open\nBit 5=0 Always\nBit 4=1 Clamp drive raised\nBit 3=1 Clamp drive lowered\nBit 2=1 Printhead at right side\nBit 1=1 Printhead at left side\nBit 0=1 Knife at home position\nByte 6 Sensors (Statement):\nBit 7=0 Always\nBit 6=1 Media transport (S3) sensor covered\nBit 5=1 Media printhead sensor (S4) covered\nBit 4=0 Always\nBit 3=0 Always\nBit 2=0 Always\nBit 1=1 Media feed sensor (X12) covered\nBit 0=1 Media capture sensor (X17) covered\nByte 6 Sensors (Buncher):\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=0 Always\nBit 1=1 Media feed sensor (X12) covered\nBit 0=1 Media capture sensor (X17) covered",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-107",
    "module": "STATEMENT ONLY PRINTER",
    "page": 107,
    "section": "M-DATA",
    "content": "STATEMENT ONLY PRINTER\nM-DATA\nByte 7 Sensors (Statement):\nBit 7=0 Always\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=0 Always\nBit 2=1 Media exit sensor (S1) covered\nBit 1=0 Always\nBit 0=1 Media transport sensor (S2) covered\nByte 7 Sensors (Buncher):\nBit 7=0 Always.\nBit 6=0 Always\nBit 5=0 Always\nBit 4=0 Always\nBit 3=1 Media exit sensor (B1) covered\nBit 2=0 Always\nBit 1=1 Stack area sensor (B2) covered\nBit 0=1 Primary transport sensor (B3) covered",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-108",
    "module": "PROCESSOR AND SYSTEM",
    "page": 108,
    "section": "SYSTEM ESCAPES",
    "content": "PROCESSOR AND SYSTEM\nSYSTEM ESCAPES\nSystem escape codes are most usually returned from\napplication or system software. Their causes are too complex to\ngive a meaningful explanation here. For more information, refer\nto the publication\nTroubleshooting on a Development Terminal,\nD1-2561.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-109",
    "module": "PROXIMITY DETECTOR",
    "page": 109,
    "section": "TURNAROUND PLUG",
    "content": "PROXIMITY DETECTOR\nTURNAROUND PLUG\nTurnaround plug C (AT&T Part No. 445-0596570) provides the\nloop to test the outputs of port C (output) at port A (input).\nM-STATUS\n00 Good\n03 Error in turnaround test\nM-DATA (For M-STATUS 00)\nByte 0 Detector status:\n30 Inactive\n31 Active.\nM-DATA (For M-STATUS 03)\nByte 0 Turnaround test state of input line 0:\n30 Good\n31 Stuck high\n32 Stuck low\nByte 1 Turnaround test state of input line 1:\n(Statuses as for Byte 0)\nByte 2 Turnaround test state of output line 0:\n(Statuses as for Byte 0)\nByte 3 Turnaround test state of output line 1:\n(Statuses as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-110",
    "module": "PROXIMITY DETECTOR",
    "page": 110,
    "section": "M-DATA",
    "content": "PROXIMITY DETECTOR\nM-DATA\nByte 4 Turnaround test state of output line 2:\n(Statuses as for Byte 0)\nByte 5 Turnaround test state of output line 3:\n(Statuses as for Byte 0)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-111",
    "module": "SDC SERVICE",
    "page": 111,
    "section": "M-STATUS",
    "content": "SDC SERVICE\nM-STATUS\n00 Good.\n01 Turnaround test failure.\n02 Command rejected\n146 SDC link failure\nM-DATA\nNone",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-112",
    "module": "SECURITY CAMERA",
    "page": 112,
    "section": "TURNAROUND PLUG",
    "content": "SECURITY CAMERA\nTURNAROUND PLUG\nA turnaround plug is required for the security camera RS232\nturnaround test.\nM-STATUS\n00 Picture taken.\n01 NAK received.\n03 Hardware error detected, bad communication.\n97 Timeout error.\n98 Communications error.\n146 SDC link failure.\nM-DATA\nNote: M-DATA marked * are specific to the Data Associates\ncamera.\nByte 0 Turnaround test:\n00 Good\n01 Parity error\n02 Overrun error\n03 Framing error\n04 DTR, DSR timeout\n05 Tx timeout\n06 Rx timeout",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-113",
    "module": "SECURITY CAMERA",
    "page": 113,
    "section": "M-DATA",
    "content": "SECURITY CAMERA\nM-DATA\nByte 0 UART Status Byte if NAK received or no\nresponse:\nBit 7 Data Set Ready (reset if plug not attached)\nBit 6 0\nBit 5 Framing error (invalid stop bit in character)\nBit 4 Overrun error (character not read before next\nreceived)\nBit 3 0\nBit 2 TXEMPTY, UART transmitter buffer ready to accept\ncharacter for transmission\nBit 1 RXRDY, set when character received\nBit 0 TXRDY, set when ready to transmit a character\nByte 0 For the Take Picture/Controller Status tests *\n30 Camera OK/Camera busy\nByte 1 For the Take Picture/Controller Status tests *\n30 Camera OK\n31 Camera Busy\nByte 2 For the Take Picture/Controller Status tests *\n30 Camera OK/Camera busy\nByte 3 For the Take Picture/Controller Status tests *\n31 Camera OK/Camera busy",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-114",
    "module": "TOUCH SCREEN",
    "page": 114,
    "section": "M-STATUS",
    "content": "TOUCH SCREEN\nM-STATUS\n00 No error\n03 Hardware error - Touch screen controller hardware\nerror\n04 Not calibrated - Touch screen has not been calibrated\nM-DATA (FOR M-STATUS = 03)\nByte 0 Touch screen error code (Hex):\n00 No error\n03 A/D converter error\n04 Failed beam(s) detected\n05 Communications error (controller/frame interface\nerror)\n06 Weak beam(s) detected.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-115",
    "module": "COMMUNICATIONS GROUP 1",
    "page": 115,
    "section": "INTRODUCTION",
    "content": "COMMUNICATIONS GROUP 1\nINTRODUCTION\nThis section deals with the following communications protocols:\n• TC500 Asynchronous\n• TC500 Synchronous\n• NCR/ISO Asynchronous\n• IBM 3270 Bisynchronous\n• IBM 3275 Bisynchronous\n• IBM 2265 Asynchronous\n• Point To Point RS-232\n• General BSC Bisynchronous\n• VIP 7700 Honeywell\n• ANSI X3.28 Synchronous\n• Olivetti 349 Bisynchronous\n• D5 Tributary\n• Sperry UTS 20 Synchronous.\nM-STATUS\n00 No error.\n10 Communications loss. Timed out.\n20 Communications restored.\n30 Transmit abandoned. Failed to transmit data given to\nit in a send command on three consecutive poll\ncycles.\n31 Carrier error. (Transmit abandoned for VIP 7700\nHoneywell, ANSI X3.28)\n32 Time out on transmit.\n40 Receive abandoned.\n41 Receive abandoned.\n42 Receive abandoned.\n43 Sequence error. (Receive denied for General BSC\nBisync)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-116",
    "module": "COMMUNICATIONS GROUP 1",
    "page": 116,
    "section": "M-STATUS",
    "content": "COMMUNICATIONS GROUP 1\nM-STATUS\n50 Modem interface error. (Fatal Modem Error for IBM\n2265 Async)\n51 Fatal modem interface error.\n52 Modem interface error.\n60 Could not create DSA for OPEN.\n69 A fatal communications error has been detected.\n81 No Data Set Ready detected.\n82 No Carrier detected.\n83 No Clear to Send detected\n84 No characters transmitted.\n85 No characters received.\n86 Parity error detected.\n87 Receiver overrun error\n88 Data mismatch. The data received was not the same\nas the test pattern transmitted.\n89 No external turnaround detected. The Test Indicator\nfailed to turn ON.\n90 CRC error.\nM-DATA - IBM 3270 BISYNC (FOR M-STATUS 50 - 52)\nStatus of modem interface signals when modem failure is\nreported.\n01 DTR (Data Terminal Ready)\n02 RTS (Request To Send)\n04 RLSD (Receive Line Signal Detect Carrier)\n08 WC (Wrap Command)\n10 RFS (Ready For Sending Clear To Send)\n20 DSR (Data Set Ready)\n40 CI (Call Indicator)\n80 WS (Wrap Indicator)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-117",
    "module": "COMMUNICATIONS GROUP 1",
    "page": 117,
    "section": "M-DATA - ALL PROTOCOLS (M-STATUS 69)",
    "content": "COMMUNICATIONS GROUP 1\nM-DATA - ALL PROTOCOLS (M-STATUS 69)\nByte 0: Comms number\nByte 1: Protocol I.D\nByte 2: Hardware Variant\n01 ISA PCCM\n10 MCA PCCM\n12 50XX xa",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-118",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 118,
    "section": "INTRODUCTION",
    "content": "COMMUNICATIONS GROUP 2\nINTRODUCTION\nThis section deals with the following communications protocols:\n• NCR/DLC Common Carrier Link\n• HDLC\n• SNA(3624)/SDLC\n• General SNA/SDLC\n• NCR/DLC In-House Link\nM-STATUS\n10 No Poll received within specified time frame\n11 DISC received while in NRM.\n12 No SNRM received during OPEN within specified time\nframe.\n13 LU-LU session terminated.\n14 Waiting for Network connection (OPEN command)\n20 Communications restored. Polling has resumed.\n21 Communications restored. SNRM has been received\nwhile in Disconnect Mode. (Link protocol\nestablishment for SNA (3624)/SDLC)\n22 Link protocol reset. SNRM has been received while in\nNRM.\n23 Communications restored.\n29 FRMR sent.\n30 Output abandoned due to I-frame being rejected by\nprimary three times.\n31 RLSD error.\n32 Timeout on transmit. Output Complete interrupt did\nnot occur in time.\n33 Negative SNA response received.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-119",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 119,
    "section": "M-STATUS",
    "content": "COMMUNICATIONS GROUP 2\nM-STATUS\n34 Load procedure error. (Bracket error for General\nSNA/SDLC)\n35 Illegal or out of sequence message during load.\n(SEND not possible because in Receive Mode for\nGeneral SNA/SDLC)\n36 No SNA response received in time.\n37 Send not possible due to Data Traffic not allowed.\n38 SEND invalid or not allowed.\n40 Send not possible within 150 seconds or Send is not\nacknowledged.\n44 Negative SNA response transmitted.\n45 Special SNA Command received.\n50 Modem failure. DSR has failed to switch ON after\nDTR was switched ON during OPEN.\n51 Modem failure. CTS has failed to switch ON after RTS\nwas switched ON.\n52 Modem failure. CTS dropped while RTS was still ON\nor CSR dropped while DTR was still ON.\n53 DSR is raised.\n61 No DSA available to assemble/segment chain\nmessage.\n62 Requested Local Network Address not available.\n63 Logical Connection not closed.\n69 A fatal communications error had been detected.\n81 No Data Set Ready detected.\n82 No Carrier (RLSD) detected.\n83 No Clear to Send detected.\n84 Timeout on transmit (no characters transmitted).\n85 Timeout on receive (no characters received).\n86 (Reserved).\n87 Receiver overrun error.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-120",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 120,
    "section": "M-STATUS",
    "content": "COMMUNICATIONS GROUP 2\nM-STATUS\n88 Data mismatch. The data received was not the same\nas the test pattern transmitted.\n89 No external turnaround detected. The test indicator\nfailed to turn ON.\n90 Data mismatch or FCS error detected.\nM-DATA - ALL PROTOCOLS (FOR M-STATUS 50-52)\n01 DTR (Data Terminal Ready)\n02 RTS (Request To Send)\n04 RLSD (Receive Line Signal Detect Carrier)\n08 WC (Wrap Command)\n10 RFS (Ready For Sending Clear To Send)\n20 DSR (Data Set Ready)\n40 CI (Call Indicator)\n80 WI (Wrap Indicator)\nM-DATA - NCR/DLC, HDLC, GENERAL SNA/SDLC,\nSNA (3624)/SDLC  (FOR M-STATUS 69)\nM-DATA 0 = Comms Number\nM-DATA 1 = Protocol I.D.\nM-DATA 2 = Hardware Variant\n• 01 = ISA PCCM\n• 10 = MCA PCCM\n• 12 = 50XX xa",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-121",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 121,
    "section": "M-DATA - SNA (3624)/SDLC, GENERAL SNA/SDLC",
    "content": "COMMUNICATIONS GROUP 2\nM-DATA - SNA (3624)/SDLC, GENERAL SNA/SDLC\n(FOR M-STATUS 13)\nSNA command that terminated LU-LU session:\n11 ACTPU\n12 DACTPU\n0D ACTLU\n0E DACTLU\n32 UNBIND",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-122",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 122,
    "section": "M-DATA - SNA (3624)/SDLC (FOR M-STATUS 29)",
    "content": "COMMUNICATIONS GROUP 2\nM-DATA - SNA (3624)/SDLC (FOR M-STATUS 29)\nSpecial information about the reason for sending a FRMR.\nByte 0 Control Field\nByte 1 Sequence numbers <VR> 0 <VS> 0\nByte 2 Reason bits\nByte 3 Originator\n02 Control field not supported (S-frame)\n03 S-frame with I-field received\n04 SNRM with I-field received\n05 Disc with I-field received\n06 Control field not supported\n07 Buffer overflow I-frame\n08 Buffer overflow other frames\n09 Invalid NR in I-frame\n10 Invalid NR in RR or REJ\n11 Invalid NR in RNR\nByte 4-7 Buffer address of received frame\nByte 8-9 Frame length\nByte 10 Received status (passed from IOH to IFL)\nM-DATA - SNA (3624)/SDLC, GENERAL SNA/SDLC\n(FOR M-STATUS 33 OR 44)\nSense code of received or transmitted negative SNA response\n(4 bytes).\nIf the negative SNA Response is to an SNA Command, the RU\n(Command code) will follow the sense code (1 to 3 bytes).Refer\nto the SNA FAP Manual for the values and their meaning.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-123",
    "module": "COMMUNICATIONS GROUP 2",
    "page": 123,
    "section": "M-DATA - SNA (3624)/SDLC, GENERAL SNA/SDLC",
    "content": "COMMUNICATIONS GROUP 2\nM-DATA - SNA (3624)/SDLC, GENERAL SNA/SDLC\n(FOR M-STATUS 45)\nThe special SNA Command received (1 to 8 bytes, hex values):\n00 SHUTD\n80 QEC\n82 RELQ\n83 CANCEL\n84 CHASE\nA1 CLEAR only reported when received in the middle of a\nchain (Load data).\n01 06 04 xx yy yy yy yy- NPE\nxx=Reason byte yy yy yy yy = Sense data\nRefer to the SNA Format and Protocol (FAP) Reference\nManuals IBM Doc. SC30-31112-2.\nM-DATA - GENERAL SNA/SDLC (FOR M-STATUS 81-\n85, 89)\nState of modem interface signals when modem failure is\nreported in the response to the Loop 3 or Special Loop 3\nCommand.\nM-DATA - GENERAL SNA/SDLC (FOR M-STATUS 87,\n88, 90)\nReceived characters of Loop test when mismatch has occurred\nor characters have otherwise not been received correctly.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-124",
    "module": "HAYES MODEM",
    "page": 124,
    "section": "M-STATUS",
    "content": "HAYES MODEM\nM-STATUS\n00 Error\n88 Data mismatch\n93 Sloop 3 test failed\n94 Loop 2 test failed\n95 Loop 3 test failed\n98 Maintenance report\nM-DATA (FOR M-STATUS 88)\nData mismatch. The data received was not the same as the test\npattern transmitted. The M-DATA contains the 8 bytes of\nreceived data.\nNote: The Sloop3 responses contain no M_DATA.\nM-DATA (FOR M-STATUS 93, 94 or 95)\nByte 0:\n01 A DosWrite command has timed out while waiting for\nCTS to be raised during test.\n02 A DosWrite command has timed out while waiting for\nDSR to be raised during test.\n03 A DosWrite command has timed out while waiting for\nDCD to be raised during test.\n04 A DosWrite error has been detected during test.\n05 A modem checksum error has been detected during\ntest.\n20 A read command waiting for a modem status has\ntimed out.\n21 A read command waiting for a modem status has\nreturned an unexpected status.\n30 No silence detected while attempting to establish a\ntest connected with a system not providing a dial tone.\n31 Engaged signal or number unobtainable while\nattempting to establish a test connection.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-125",
    "module": "HAYES MODEM",
    "page": 125,
    "section": "M-DATA",
    "content": "HAYES MODEM\nM-DATA\n32 No carrier was detected from the remote modem while\nattempting to establish the test connection.\n33 No dial tone was detected while attempting to\nestablish the test connection.\n40 The currently active connection is not V22 or V22bis.\n41 The connection has been lost during the test.\n42 The modem has not been returned a status to the\nconnection attempt within the timeout period (40\nseconds).\n43 The telephone number supplied in the Loop 2\ncommand has been blacklisted.\n80 The telephone number supplied is invalid.\nNote: Byte 0 values of 30 and greater are only returned for\nM-STATUS = 94.\nByte 1: When M-Data byte 0 = 01, 02, 03,\nBit 7 Reserved\nBit 6 Reserved\nBit 5 Reserved\nBit 4 Reserved\nBit 3 State of CTS\nBit 2 State of DSR\nBit 1 State of RI\nBit 0 State of DCD.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-126",
    "module": "IBM FINANCIAL LOOP",
    "page": 126,
    "section": "M-STATUS",
    "content": "IBM FINANCIAL LOOP\nM-STATUS\n15 Communications loss. loss of synchronization with the\nloop\n24 Communications restored.\n30 Output abandoned due to the driver receiving three\ntransmit fail statuses from the IFLA\n46 Receive overflow.\n50 Modem failure. DSR has failed to switch on while the\nLoop driver tries to connect to a Remote Loop\n52 Modem failure. CTS has dropped while RTS was ON\n53 IFLA failure. IFLA level 0 diagnostics failed\n54 IFLA failure. No response to command or bad\ncommand status\n88 Data mismatch. The data received was not the same\nas the test pattern transmitted. The M_DATA\nassociated with this report is the actual data received.\nIf the M_DATA is all FF's then no data was received\nM-DATA (FOR M-STATUS 50 OR 52)\n01 DTR (Data Terminal Ready)\n02 RTS (Request To Send)\n04 RLSD (Receive Line Signal Detect Carrier)\n08 Reserved\n10 CTS (Clear To Send)\n20 DSR (Data Set Ready)",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-127",
    "module": "PC MIRLAN",
    "page": 127,
    "section": "M-STATUS",
    "content": "PC MIRLAN\nM-STATUS\n10 Communications loss.\n20 Communications restored.\n30 Transmit abandoned. Retry limit exceeded\n32 Transmit abandoned. The DPM layer did not receive a\nreply within the timeout limit.\n33 Transmit abandoned. The DPM layer received an\ninvalid DPM status.\n34 Transmit abandoned. The LLC layer could not\ntransmit successfully an LLC originated frame or was\nclosed before it could retry.\n35 Transmit abandoned. The DPM layer received an\ninvalid DPM in the IBSTATCD field of the header.\n40 A message was received which was too long.\n41 A message (other than a type 0 message) was\nreceived in which the source address was equal to the\ndestination address.\n42 An unrecognized frame is received by the LLC.\n43 Power-up frame received from a remote station.\n44 No-Memory status has been received by LLC.\n45 A No-Buffer status has been received by LLC.\n61 No DSA for message.\n65 Bus interface problem. Could not load driver onto LAN\nboard.\n66 Driver on LAN board experienced an RMX exception.\n67 82586 LAN processor in the no-resources state for\nlonger that 10 milliseconds.\n68 Hardware error.\n69 LAN processor failed to respond.\n88 Data mismatch.\n90 Checksum error.\n91 Loop1 internal test failed.\n92 Loop1 test failed.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-128",
    "module": "PC MIRLAN",
    "page": 128,
    "section": "M-STATUS",
    "content": "PC MIRLAN\nM-STATUS\n93 Loop1 command not executed.\n94 Loop2 command not executed.\n95 Loop3 command not executed.\n96 Loop2 command transmission failed.\n97 Loop2 reception failed. Routine severity.\n98 Loop2 received from remote station.\nM-DATA (GENERAL)\n01 No response received from receiving station.\n02 Negative acknowledge, no buffers available.\n03 Negative acknowledge, memory overrun.\n04 Collision retry limit reached.\n05 Lack of CRC error detected.\n06 No header or data buffer areas available.\n07 Command timeout, hardware failure.\n08 Bus error.\n09 Did not receive returned Loop2 message.\n10 Cannot receive. (Tap disconnected?).\n11 Collision detect signal error.\n12 Memory overrun or underrun.\n13 Loss of CTS signal from 82586.\n14 No loop data provided for transmission.\nM-DATA (FOR M-STATUS 33)\nThe M-DATA (2 bytes) is the invalid value found in the\nMCSTATUS field of the DPM header.\nM-DATA (FOR M-STATUS  34)\nThe M-DATA (4 bytes) is the LLC frame header of the frame to\nbe transmitted.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-129",
    "module": "PC MIRLAN",
    "page": 129,
    "section": "M-DATA (FOR M-STATUS  35)",
    "content": "PC MIRLAN\nM-DATA (FOR M-STATUS  35)\nThe M-DATA (2 bytes) is the invalid value found in the\nIBSTATCD field of the DPM header.\nM-DATA (FOR M-STATUS 42 or 43)\nThe M-DATA (up to 11 bytes) is the LLC header and up to 7\nbytes of the remainder of the frame.\nM-DATA (FOR M-STATUS  44 or 45)\nThe M-DATA (up to 11 bytes) is the LLC header and up to 7\nbytes of the remainder of the frame.\nNote: The minimum number of bytes is four.\nM-DATA (FOR M-STATUS  65)\n02 Out of memory.\n04 Failed to run.\n05 File read error.\n06 Bus retry limit reached.\n07 Level 0 error on MIRLAN board.\n11 Bad command.\n12 Data error.\n13 No data.\n14 Timeout.\n15 BCC error.\n81 Bad load record. (Detected by the boot loader).\n82 Load record too large. (Received by boot loader).\n83 Load record checksum error. (Detected by boot\nloader).",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-130",
    "module": "PC MIRLAN",
    "page": 130,
    "section": "M-DATA FOR (M-STATUS  66)",
    "content": "PC MIRLAN\nM-DATA FOR (M-STATUS  66)\nThe M_DATA (4 bytes) is as follows:\n• The first 2 bytes contain the token (word value) of the\ntask which made the offending RMX call\n• The second 2 bytes contain the return address (word\nvalue of IP) of the offending RMX call.\nM-DATA (FOR M-STATUS 97 or 98)\nThe M_DATA (up to 11 bytes) is the header and up to 7 bytes of\nthe remainder of the frame.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-131",
    "module": "SNA X.21 ATM/CSS WITH SHM",
    "page": 131,
    "section": "M-STATUS",
    "content": "SNA X.21 ATM/CSS WITH SHM\nM-STATUS\n10 No Poll received within specified time frame in Normal\nResponse Mode (open).\n11 DISC received while in NRM.\n12 No SNRM received during OPEN within specified time\nframe.\n13 LU-LU session terminated due to receipt of UNBIND\nor ACTLU or DACTLU or ACTPU.\n14 Waiting for Network connection (OPEN Command)\n21 Link protocol established. SNRM has been received\nwhile in NDM.\n22 Link protocol reset. SNRM has been received while in\nNRM.\n23 Communications restored. LU-LU session has been\n(re-)established.\n28 XID command received or TEST/FRMR response\nsent (first time)\n30 Output abandoned due to I-frame being rejected by\nprimary N-2+1 times. (SDLC level).\n31 RLSD error.\n32 Timeout on transmit. Output complete interrupt did not\noccur in time.\n33 Negative SNA response received.\n34 Bracket error (only when Bracketing is used) For\nexample SEND not possible because Bracket of\nprevious transaction has not ended.\n35 SEND not possible because in Receive Mode (Half\nDuplex Flip-Flop and Contention modes only).\n36 No SNA Response received in time.\n37 SEND not possible due to Data Traffic not allowed.\nFor example Quiesced, Shutdown or cleared.\n38 SEND (SNA Command/Response) invalid or not\nallowed with current FM profile, or chaining error when\napplication does control the chaining.\n44 Negative SNA response transmitted.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-132",
    "module": "SNA X.21 ATM/CSS WITH SHM",
    "page": 132,
    "section": "M-STATUS",
    "content": "SNA X.21 ATM/CSS WITH SHM\nM-STATUS\n45 Special SNA Command received.\n50 Modem failure. DSR has failed to switch ON after\nDTR was switched ON during OPEN.\n51 Modem failure. CTS has failed to switch ON after RTS\nwas switched ON.\n52 Modem failure. CTS or (DSR) dropped while RTS or\n(DTR) was still ON (X.21 Disconnection).\n53 DSR raised (X.21 Connection).\n61 No DSA available to assemble/segment a chain-\nmessage, or to send an SNA Response initiated by\nthe application.\n62 Requested Local Network Address not available.\n63 Logical Connection not closed/released.\n69 A fatal communications error has been detected.\n81 No Data Set Ready detected.\n82 No carrier (RLSD) detected.\n83 No Clear To Send detected.\n84 Timeout on transmit (no characters transmitted).\n85 Timeout on receive (no characters received).\n86 (Reserved).\n87 Receiver overrun error.\n88 Data mismatch The data received was not the same\nas the test pattern transmitted.\n89 No external turnaround detected. The Test Indicator\nfailed to turn ON.\n90 FCS error. The FCE of the received data was\nincorrect.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-133",
    "module": "SNA X.21 ATM/CSS WITH SHM",
    "page": 133,
    "section": "M-DATA (FOR M-STATUS 50 TO 53)",
    "content": "SNA X.21 ATM/CSS WITH SHM\nM-DATA (FOR M-STATUS 50 TO 53)\nState of modem interface signals when modem failure is\nreported. This is one byte with the following layout:\n01 DTR (Data Terminal Ready)\n02 RTS (Request to Send)\n04 RLSD (Receive Line Signal Detect, Carrier)\n08 WC (Wrap Command)\n10 RFS (Ready For Sending, Clear To Send)\n20 DSR (Data Set Ready)\n40 CI (Call Indicator)\n80 WI (Wrap Indicator)\nM-DATA (FOR M-STATUS 13)\nSNA Command that terminated the LU-LU session (1 byte, hex\nvalues):\n11 ACTPU\n12 DACTPU\n0D ACTLU\n0E DACTLU\n32 UNBIND\nM-DATA (FOR M-STATUS 28)\nInformation of XID/TEST/FRMR field layout (control field, max\n10 bytes of information)\n87 FRMR data (3 bytes)\n89 FRMR data (3 bytes)\nAF First part of XID l-field\nBF First part of XID l-field\nE3 First part of TEST l-field\nF3 First part of TEST l-field",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-134",
    "module": "SNA X.21 ATM/CSS WITH SHM",
    "page": 134,
    "section": "M-DATA (FOR M-STATUS 45)",
    "content": "SNA X.21 ATM/CSS WITH SHM\nM-DATA (FOR M-STATUS 45)\nThe special SNA Command received (1 to 8 bytes, hex values):\nC0 SHUTD\nC8 BID\n80 QEC\n82 RELQ\n83 CANCEL\n84 CHASE\nA1 CLEAR (only reported when received in the middle of\na chain).\n01 06 04 xx yy yy yy yy - NSPE\n• xx = Reason byte\n• yy yy yy yy = Sense data.\nM-DATA (FOR M-STATUS 33 or 44)\nSense code of received or transmitted negative SNA response\n(4 bytes). If the negative SNA response is to an SNA Command,\nthe RU (Command code) will follow the sense code (1 to 3\nbytes).\nM-DATA (FOR M-STATUS 81-85 and 89)\nState of X.21 I/F TCE interface signals when modem failure is\nreported in the response to the Loop 3 or Special Loop 3\nCommand.\nM-DATA (FOR M-STATUS 87, 88 and 90)\nReceived characters of Loop test when mismatch has occurred\nor characters have otherwise not been received correctly.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-135",
    "module": "SNA X.25",
    "page": 135,
    "section": "M-STATUS",
    "content": "SNA X.25\nM-STATUS\n10 Retry count expired (DISC or SABM).\n11 DISC/DM received while in ABM.\n13 Logical Connection terminated.\n14 X.25 Network connection waited for or terminated.\n16 LLC Expected Frame not received or retry count\nexpired.\n17 Link protocol reset failed.\n18 LLC LDISC/LDM received while in ITS.\n19 LLC Link protocol reset failed.\n20 Link protocol reset. SABM sent, caused by N2 expiry.\n21 Link protocol established. SABM has been received\nwhile in Disconnect Mode.\n22 Link protocol reset. SABM has been received while in\nABM or SABM sent, caused by protocol error.\n23 Communications restored. Logical connection has\nbeen (re-) established.\n24 X.25 Network connection initiated or re-established.\n25 LLC Link protocol reset. LSABM/LSNRM sent, caused\nby LN2 expiry.\n26 LLC Link protocol established.\n27 LLC Link protocol reset. LSABM/LSNRM received in\nITS.\n28 LLC XID command received/TEST/FRMR response\nsent (first time).\n29 FRMR sent (first time).\n30 Output abandoned due to I-frame having been\nrejected by primary three times (SDLC level).\n31 RLSD error. RLSD failed to drop.\n32 Timeout on transmit. Output Complete interrupt did\nnot occur in time.\n33 Negative SNA response received.\n34 Bracket error (only when bracket is used).",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-136",
    "module": "SNA X.25",
    "page": 136,
    "section": "M-STATUS",
    "content": "SNA X.25\nM-STATUS\n35 Send not possible because in Receive Mode.\n36 No SNA Response received in time.\n37 Send not possible due to Data Traffic not allowed.\n38 Send (SNA Command) invalid, or not allowed with\ncurrent FM profile, or chaining error when application\ndoes control the chaining.\n39 DCE busy (RNR received).\n44 Negative SNA response transmitted.\n45 Special SNA Command received.\n46 Network diagnostic information.\n47 DTE busy (RNR transmitted).\n48 LLC ATM busy (LRNR transmitted).\n50 Modem failure. DSR has failed to switch ON after\nDTR was switched ON during OPEN.\n51 Modem failure. CTS has failed to switch ON after RTS\nwas switched ON.\n52 Modem failure. CTS dropped while RTS was still ON\nor DSR dropped while DTR was still ON.\n53 DSR raised.\n60 No DSA available to generate structures for a logical\nconnection.\n61 No DSA available to assemble/segment a message.\n62 Requested Local Network Address not available.\n63 Logical Connection not closed/released.\n69 A fatal communications error has been detected.\n70 X.25 Network Level response timeout or VC reset.\n71 LLC Output abandoned due to LI-frame been rejected\nby primary three times.\n72 LLC Host busy (LRNR received).\n81 No Data Set Ready detected.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-137",
    "module": "SNA X.25",
    "page": 137,
    "section": "M-STATUS",
    "content": "SNA X.25\nM-STATUS\n82 No carrier (RLSD) detected.\n83 No Clear to Send detected.\n84 Timeout on transmit (no characters transmitted).\n85 Timeout on receive (no characters received).\n86 (Reserved).\n87 Receiver overrun error.\n88 Data mismatch. The data received was not the same\nas the test pattern transmitted.\n89 No external turnaround detected. The Test Indicator\nfailed to turn ON.\n90 FCS error detected.\nM-DATA (FOR M-STATUS 50 TO 52)\nState of modem interface signals when modem failure is\nreported.\n01 DTR (Data Terminal Ready)\n02 RTS (Request To Send)\n04 RLSD (Receive Line Signal Detect Carrier)\n08 WC (Wrap Command)\nl0 RFS (Ready For Sending Clear To Send)\n20 DSR (Data Set Ready)\n40 CI (Call Indicator)\n80 WI (Wrap Indicator)\nM-DATA (FOR M-STATUS 10, 11, 17, 20 - 22, 29, 30,\n39, 47)\nLevel-2 report: last l0 or 7 LPH states and the command field of\nthe frame causing the report. In cases where frame reject data\nis present, the last seven states followed by the FRMR data are\nreported, otherwise the last ten states.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-138",
    "module": "SNA X.25",
    "page": 138,
    "section": "M-DATA (FOR M-STATUS 14, 24, 70)",
    "content": "SNA X.25\nM-DATA (FOR M-STATUS 14, 24, 70)\nLevel-3 report: VC station state, report type, received packet\ntype, and either:\n• throughput classes, packet sizes and window sizes if\nnegotiated in Call Packets as received in Incoming\nCall packet or as received in Call accepted packet if\nnegotiation applicable, or\n• cause code (if applicable) and diagnostic code if\npresent.\nM-DATA (FOR M-STATUS 46)\nNetwork generated diagnostic information.\nM-DATA (FOR M-STATUS 16, 18, 19, 25, 26, 27, 28, 48,\n71, 72)\nLLC report: last 9, 8 or 5 LLC states and the command field of\nthe frame causing the report. In case Frame reject data is\npresent, the last five states followed by the FRMR data are\nreported, otherwise, the last nine states with exception of M-\nSTATUS = 26 where the last eight states are reported followed\nby one of identification.\nNote: For QLLC numbers (5, 8, 9) correspond to (7, 9, 10)\nbecause of one byte control field.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-139",
    "module": "SNA X.25",
    "page": 139,
    "section": "M-DATA (FOR M-STATUS 13)",
    "content": "SNA X.25\nM-DATA (FOR M-STATUS 13)\nSNA Command that terminated the LU-LU session, (l byte, hex\nvalues):\n11 ACTPU\n12 DACTPU\n0D ACTLU\n0E DACTLU\n32 UNBIND, or indication of level which indicated logical\nconnection termination:\nFF DLC\nFE X.25 packet level FD - LLC\nM-DATA (FOR M-STATUS 45)\nThe special SNA Command received, (1 to 8 byte, hex values):\nC0 SHUTD\n80 QEC\n82 RELQ\n83 CANCEL. This report is also sent when the CSS\nsends a negative response to a partial receive chain.\n84 CHASE\nA1 CLEAR only reported when received in the middle of a\nchain.\n01 06 04 xx yy yy yy yy - NSPE\nxx = Reason byte yy yy yy yy = Sense data.\nM-DATA (FOR M-STATUS 33 or 44)\nSense code of received or transmitted negative SNA response\n(4 bytes). If the negative SNA Response is to an SNA\nCommand, the RU (Command code) will follow the sense code\n(l to 3 bytes).",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-140",
    "module": "SNA X.25",
    "page": 140,
    "section": "M-DATA (FOR M-STATUS 61)",
    "content": "SNA X.25\nM-DATA (FOR M-STATUS 61)\nLength of DSA required (word, T_INFO size only). A report\nsegment requires 11 bytes more.\nM-DATA (FOR M-STATUS 69)\n• M-DATA 0 - Comms Number\n• M-DATA 1 - Protocol I.D.\n• M-DATA 2 - Hardware Variant\n• 01 = lSA PCCM\n• 10 = MCA PCCM\n• 12 = 50XX xa\nM-DATA (FOR M-STATUS 81-85 and 89)\nState of modem interface signal (1 byte) when modem failure is\nreported in the response to the Loop 3 or Special Loop 3\nCommand.\nM-DATA (FOR M-STATUS 87, 88, 90)\nReceived characters of Loop test when mismatch has occurred\nor characters have otherwise not been received correctly.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-141",
    "module": "TCP/IP",
    "page": 141,
    "section": "M-STATUS",
    "content": "TCP/IP\nM-STATUS\n0A Communications lost.\n1E Transmit failure.\n28 Receive failure.\nM-DATA\nMaintenance data is broken down into different classifications\ndepending upon the type of erro which has occurred. The format\nfor the M-Data is:\nByte 0 Error Type\nByte 1-n Additioal information.\nByte 0 The error type can take the following values:\n3 API error\n4 Formatting error\n5 Validation error\n6 Fatal erroc",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-142",
    "module": "TCP/IP",
    "page": 142,
    "section": "M-DATA",
    "content": "TCP/IP\nM-DATA\nByte 1 API Error For Byte 0 = 3\n00 TA_ASS_ACCEPT\n01 TA_AAS_BIND\n02 TA_AAS_CONNECT\n03 TA_AAS_GETHOSTBYNAME\n04 TA_AAS_GETSOCKOPT\n05 TA_AAS_HTONL\n06 TA_AAS_HTONS\n07 TA_AAS_INET_ADDR\n08 TA_AAS_IOCTL\n09 TA_AAS_KERN_INIT\n0A TA_AAS_LISTEN\n0B TA_AAS_NTOHL\n0C TA_AAS_NTOHS\n0D TA_AAS_PING\n0E TA_AAS_RECV\n0F TA_AAS_RECVFROM\n10 TA_AAS_SELECT\n11 TA_AAS_SEND\n12 TA_AAS_SENDTO\n13 TA_AAS_SETSOCKOPT\n14 TA_AAS_SHUTDOWN\n15 TA_AAS_SOCKET",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-143",
    "module": "TCP/IP",
    "page": 143,
    "section": "M-DATA",
    "content": "TCP/IP\nM-DATA\nBytes 2-3 API Error Code For Byte 0 = 3\n2200 The paprameter sent to the command was not a valid\nsocket descriptor\n2800 The message passed to the API exceeds the\nmaximum for function call being used\n3100 The SST cannot reach the server specified by the\nconnection service\n3300 The network cannot bereached by the SST\n3700 The third party API has been unable to allocate itself\nbuffer space when trying to send data\n3900 The connection has been lost\n3C00 The connection establishment has timed out before a\nconnection was made\n3D00 The server is not ready to accept a connection from\nthe SST. The server must have successfully called a\nbind() and listen ().\n4100 There is no route to the server.\nByte 1 Formatting Error For Byte 0 = 4\n01 Insufficient TX header\n02 Insufficient received bytes.\nByte 1 Validation Error For Byte 0 = 5\n01 TCP Server\n02 UDP connection\nBytes 2-5 For Byte 0 = 5\nInternet address which failed validation\nByte 6-11 For Byte 0 = 5 and Byte 1 = 02\nFirst Five bytes of UDP message.\nByte 1 Fatal Error For Byte 0 = 6\nFunction ID. Refer to API Error (Byte 1 for Byte 0 = 3)\nByte 2-3 API Error Codes For Byte 0 = 6\n0100 The network subsystem has not been started.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-144",
    "module": "TOKEN RING ADAPTER",
    "page": 144,
    "section": "M-STATUS",
    "content": "TOKEN RING ADAPTER\nM-STATUS\n00 No error.\n10 Communications lost due to protocol procedure event.\n20 Communications restored due to protocol procedure\nevent.\n30 Transmit failure.\n40 Receive failure.\n50 Failure with hardware, for example cable fault.\n60 System failure, for example no DSA.\n88 Data mismatch, the data received was not the same\nas the test pattern transmitted.\n92 Loop 1 test failed.\n94 Loop 2 test failed.\n95 Loop 3 test failed.\n96 Ring status.\n97 PCTR Adapter check.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-145",
    "module": "TOKEN RING ADAPTER",
    "page": 145,
    "section": "M-DATA (GENERAL)",
    "content": "TOKEN RING ADAPTER\nM-DATA (GENERAL)\nByte 0: Source of Problem\n00 Logon/Install Access Module Service - AMS00\n02 Primary Logical Connection Service - CONN002\n03 General Server Access Module Service - AMS03\n04 SNA Access Module Service - AMS04\n05 NETBIOS Access Module Service - AMS05\n06 LLC Access Module Service - AMS06\n07 MAC Access Module Service - AMS07\n7C Bus Interface Job\n7D Adapter Handler Software (AHS)\n7E Diagnostic Service\n7F CSS Router\n80\nto Secondary Logical Connection Services - CONNxxx.\nFF\nM-DATA (FOR M-STATUS 88)\nFor Byte 0 see M-DATA (GENERAL).\nThe M_DATA contains the received data (the data received was\nnot the same as the data transmitted):\n• LOOP1 and LOOP3 failure:\n• Byte 1 - Index to 1st error byte\n• Byte 2 to 10 - Byte following 1st byte in error\n• LOOP2 failure:\n• Byte 1 - Number of test packets received\n• Byte 2 - Number of good test packets.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-146",
    "module": "TOKEN RING ADAPTER",
    "page": 146,
    "section": "M-DATA (FOR M-STATUS 92 or 95)",
    "content": "TOKEN RING ADAPTER\nM-DATA (FOR M-STATUS 92 or 95)\nFor Byte 0 see M-DATA (GENERAL).\nLOOP1 and LOOP3 test information:\nByte 0 LLC error\nByte 1 LLC command code\nByte 2 LLC return error.\nM-DATA (FOR M-STATUS 94)\nFor Byte 0 see M-DATA (GENERAL).\nLOOP2 test information:\n• LLC command failure:\n• Byte 0 - LLC error\n• Byte 1 - LLC command code\n• Byte 2 - LLC return error\n• If CDATA not equal to 6 or 0:\n• Byte 0 - Diagnostic module\n• Byte 1 - Invalid parameter.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-147",
    "module": "TOKEN RING ADAPTER",
    "page": 147,
    "section": "M-DATA (FOR M-STATUS 96)",
    "content": "TOKEN RING ADAPTER\nM-DATA (FOR M-STATUS 96)\nFor Byte 0 see M-DATA (GENERAL).\nRing status information is returned as two bytes:\nByte 1:\nBit 7 Counter overflow\nBit 6 Single station\nBit 5 Ring recovery.\nByte 2:\nBit 7 Signal loss\nBit 6 Hard error\nBit 5 Soft error\nBit 4 Transmit beacon\nBit 3 Lobe cable fault\nBit 2 Auto removal error\nBit 1 Reserved\nBit 0 Remove received\nM-DATA (FOR M-STATUS 97)\nFor Byte 0 see M-DATA (GENERAL).\nPCTR adapter check information is returned as two bytes:\nByte 1:\nBit 7 Parity error when PCTR adapter bus was copying a\nframe from the ring\nBit 6 Parity error when the PCTR adapter was transmitting\nonto the ring\nBit 5 Ring underrun\nBit 4 Ring overrun\nBit 3 Invalid interrupt\nBit 2 Invalid error interrupt\nBit 1 Invalid XOP\nBit 0 Reserved.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-148",
    "module": "TOKEN RING ADAPTER",
    "page": 148,
    "section": "M-DATA",
    "content": "TOKEN RING ADAPTER\nM-DATA\nByte 2:\nBit 7 DIO parity\nBit 6 DMA read abort\nBit 5 DMA write abort\nBit 4 Illegal OP code\nBit 3 Comms processor detects PCTR adapter bus parity\nerror\nBit 2 Reserved\nBit 1 SIF detects PCTR adapter bus parity error\nBit 0 PH detects PCTR adapter bus parity error.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-149",
    "module": "X.25/LAPB",
    "page": 149,
    "section": "M-STATUS",
    "content": "X.25/LAPB\nM-STATUS\n10 Retry count expired (DISC or SABM).\n11 DISC/DM received while in ABM.\n12 No UA received during OPEN within specified time\nframe.\n13 Logical connection terminated (unexpected).\n14 Waiting for Network connection (OPEN Command).\n17 Link protocol reset failed.\n20 Link protocol reset. SABM sent.\n21 Link protocol established. SABM has been received\nwhile in Disconnect Mode.\n22 Link protocol reset. SABM has been received while in\nABM.\n23 Communications restored. Logical connection has\nbeen (re-)established.\n24 Connection set-up initiated.\n29 FRMR sent (first time).\n30 Output abandoned due to I-frame been rejected by\nprimary three times. (SDLC level).\n31 RLSD error. RLSD failed to drop when this station\nwanted to transmit and Carrier Flags indicate that\nRLSD must be OFF first.\n32 Timeout on transmit. Output Complete interrupt did\nnot occur in time.\n33 Output abandoned due to receipt of negative network\nlevel response.\n36 Network Level response timeout.\n37 Logical Connection reset.\n39 DCE busy (RNR received).\n46 Network diagnostic information.\n47 DTE busy (RNR transmitted).\n50 Modem failure. DSR has failed to switch ON after\nDTR was switched ON during OPEN.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-150",
    "module": "X.25/LAPB",
    "page": 150,
    "section": "M-STATUS",
    "content": "X.25/LAPB\nM-STATUS\n51 Modem failure. CTS has failed to switch ON after RTS\nwas switched ON.\n52 Modem failure. CTS dropped while RTS was still ON\nor DSR dropped while DTR was still ON.\n60 No DSA available to generate structures for a logical\nconnection.\n61 No DSA available to assemble/segment a message.\n62 No logical channel available.\n63 Logical Connection not closed/released.\n69 A fatal communications error has been detected.\n81 No Data Set Ready detected.\n82 No Carrier (RLSD) detected.\n83 No Clear To Send detected.\n84 Timeout on transmit (no characters transmitted).\n85 Timeout on receive (no characters received).\n86 (Reserved).\n87 Receiver overrun error.\n88 Data mismatch. The data received was not the same\nas the test pattern transmitted.\n89 No external turnaround detected. The Test Indicator\nfailed to turn ON.\n90 Data-mismatch or FCS error detected.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-151",
    "module": "X.25/LAPB",
    "page": 151,
    "section": "M-DATA (FOR M-STATUS 50 -52)",
    "content": "X.25/LAPB\nM-DATA (FOR M-STATUS 50 -52)\nState of modem interface signals when modem failure is\nreported. The M-DATA buffer contains one byte with the\nfollowing layout:\n01 DTR (Data Terminal Ready)\n02 RTS (Request To Send)\n04 RLSD (Receive Line Signal Detect Carrier)\n08 WC (Wrap Command)\n10 RFS (Ready For Sending Clear To Send)\n20 DSR (Data Set Ready)\n40 CI (Call Indicator)\n80 WI (Wrap Indicator).\nM-DATA (FOR M-STATUS 10, 11, 17, 20 - 22, 29, 30,\n39, 47)\nLevel-2 report giving last ten or seven LPH states and the\ncommand field of the frame causing the report. In cases where\nframe reject data is present, the last seven states followed by\nthe FRMR data are reported, otherwise the last ten states are\nreported.\nM-DATA (FOR M-STATUS 69)\nM DATA 0 = Comms Number\nM_DATA 1 = Protocol I.D.\nM_DATA 2 = Hardware Variant\n• 01 = ISA PCCM\n• 10 = MCA PCCM\n• 12 = 50XX xa",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  },
  {
    "id": "DB-152",
    "module": "X.25/LAPB",
    "page": 152,
    "section": "M-DATA (FOR M-STATUS 13, 14, 23, 36, 37)",
    "content": "X.25/LAPB\nM-DATA (FOR M-STATUS 13, 14, 23, 36, 37)\nLevel-3 report: station state, report type, received packet type,\ncause code (if applicable) and diagnostic code if present.\nM-DATA (FOR M-STATUS 46)\nNetwork generated diagnostic information.\nM-DATA (FOR M-STATUS  61)\nLength of DSA required (word, T_DATA size only). A report\nsegment requires 11 bytes more.\nM-DATA (FOR M-STATUS 81-85 and 89)\nState of modem interface signal (1 byte) when modem failure is\nreported in the response to the Loop 3 or Special Loop 3\nCommand.\nM-DATA (FOR M-STATUS 87, 88, 90)\nReceived characters of Loop test when mismatch has occurred\nor characters have otherwise not been received correctly.",
    "source": "56XX ATMs Diagnostic Status Code Note Book"
  }
];

export default knowledgeBase;
