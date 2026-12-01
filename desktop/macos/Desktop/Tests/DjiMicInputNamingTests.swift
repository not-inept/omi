import XCTest

@testable import Omi_Computer

/// The microphone picker labels a DJI Mic by its CoreAudio input name, since
/// that name is the only identity signal macOS gives for a USB or Bluetooth mic.
final class DjiMicInputNamingTests: XCTestCase {

  func testMatchesDjiMicProductNames() {
    for name in ["DJI MIC 3", "DJI Mic 2", "DJI Mic Mini", "DJI Mic3 RX", "dji-mic 2", "DJI Mic"] {
      XCTAssertTrue(AudioCaptureService.isDjiMicName(name), name)
    }
  }

  func testDoesNotClaimUnrelatedInputs() {
    let names = [
      "MacBook Pro Microphone",
      "DJI Osmo Pocket 3",
      "DJI Microphone",
      "AirPods Pro",
      "Comica Mic",
      "Ray-Ban Meta",
    ]
    for name in names {
      XCTAssertFalse(AudioCaptureService.isDjiMicName(name), name)
    }
  }

  func testReceiverOnUsbGetsDjiSubtitleAndBadge() {
    XCTAssertEqual(
      MicrophonePickerRowLabel.subtitle(name: "DJI MIC 3", isBluetooth: false),
      "DJI Mic receiver — full-quality audio from its wireless transmitters")
    XCTAssertEqual(MicrophonePickerRowLabel.badge(name: "DJI MIC 3"), "DJI")
  }

  func testTransmitterOverBluetoothKeepsBluetoothSubtitle() {
    XCTAssertEqual(
      MicrophonePickerRowLabel.subtitle(name: "DJI Mic 3 TX", isBluetooth: true),
      "Bluetooth microphone")
    XCTAssertEqual(MicrophonePickerRowLabel.badge(name: "DJI Mic 3 TX"), "DJI")
  }

  func testOtherRowsAreUnchanged() {
    XCTAssertEqual(
      MicrophonePickerRowLabel.subtitle(name: "Ray-Ban Meta 0A1B", isBluetooth: true),
      "Ray-Ban Meta glasses — voice-quality Bluetooth audio while capturing")
    XCTAssertEqual(MicrophonePickerRowLabel.badge(name: "Ray-Ban Meta 0A1B"), "Glasses")
    XCTAssertEqual(MicrophonePickerRowLabel.subtitle(name: "AirPods Pro", isBluetooth: true), "Bluetooth microphone")
    XCTAssertNil(MicrophonePickerRowLabel.subtitle(name: "MacBook Pro Microphone", isBluetooth: false))
    XCTAssertNil(MicrophonePickerRowLabel.badge(name: "MacBook Pro Microphone"))
  }
}
