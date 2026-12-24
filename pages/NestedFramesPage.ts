import type { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

// Names of the 4 frames on /nested_frames
export type FrameName = "left" | "middle" | "right" | "bottom";

export class NestedFramesPage extends BasePage {
  constructor(page: Page) {
    super(page, "/nested_frames");
  }

  async getFrameText(name: FrameName): Promise<string> {
    // bottom sits directly in the page; the other 3 are inside frame-top
    const frame =
      name === "bottom"
        ? this.page.frameLocator('frame[name="frame-bottom"]')
        : this.page
            .frameLocator('frame[name="frame-top"]')
            .frameLocator(`frame[name="frame-${name}"]`);

    const text = await frame.locator("body").innerText();
    return text.trim(); // remove spaces/new lines around the text
  }
}
