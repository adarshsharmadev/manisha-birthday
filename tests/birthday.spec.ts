import { test, expect } from "@playwright/test";

test.describe("Birthday Wonderland Full Journey", () => {
  test("completes all 7 scenes, secret note, gift box, music toggle, and replay with zero overflow or console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        // Ignore expected missing optional MP3 404 when using built-in music-box fallback
        const text = msg.text();
        if (!text.includes("birthday-song.mp3")) {
          consoleErrors.push(text);
        }
      }
    });

    // 1. Homepage loads successfully with initial audio prompt popup
    await page.goto("/");
    await expect(page.getByTestId("audio-prompt-modal")).toBeVisible();
    await page.getByTestId("enable-music-btn").click();
    await expect(page.getByTestId("audio-prompt-modal")).toBeHidden();

    await expect(page.getByTestId("scene-welcome")).toBeVisible();
    await expect(page.getByText("Hey, Beautiful...")).toBeVisible();
    await expect(
      page.getByTestId("scene-welcome").getByText("Manisha")
    ).toBeVisible();

    // Verify no horizontal overflow
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // 5. Music control is active after enabling music and toggles cleanly
    const musicBtn = page.getByTestId("music-control");
    await expect(musicBtn).toBeVisible();
    await expect(musicBtn).toHaveAttribute("aria-pressed", "true");
    await musicBtn.click();
    await expect(musicBtn).toHaveAttribute("aria-pressed", "false");
    await musicBtn.click();
    await expect(musicBtn).toHaveAttribute("aria-pressed", "true");

    // 2. Welcome button works -> transitions to Scene 2: Envelope
    await page.getByTestId("enter-wonderland-btn").click();
    await expect(page.getByTestId("scene-envelope")).toBeVisible({
      timeout: 4000,
    });
    await expect(
      page.getByText("Someone has prepared something special for you...")
    ).toBeVisible();

    // 3. Envelope opens -> transitions to Scene 3: Birthday Reveal
    await page.getByTestId("open-surprise-btn").click();
    await expect(page.getByTestId("scene-reveal")).toBeVisible({
      timeout: 5000,
    });

    // 4. Birthday reveal displays after suspense & flash
    await expect(page.getByTestId("reveal-headline")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByTestId("reveal-headline")).toContainText(
      "HAPPY BIRTHDAY!"
    );

    // Transition to Scene 4: Cake
    await page.getByTestId("reveal-next-btn").click();
    await expect(page.getByTestId("scene-cake")).toBeVisible({ timeout: 4000 });
    await expect(
      page.getByText("Close your eyes and make a wish...")
    ).toBeVisible();

    // 6. Cake interaction works (blow candles -> wish message + See Our Memories)
    await page.getByTestId("blow-candles-btn").click();
    await expect(
      page.getByText("May all your wishes come true, beautiful! ❤️")
    ).toBeVisible();
    await page.getByTestId("see-memories-btn").click();

    // 7. Photo gallery loads (Scene 5: Memories)
    await expect(page.getByTestId("scene-memories")).toBeVisible({
      timeout: 4000,
    });
    await expect(page.getByTestId("polaroid-card")).toBeVisible();
    const firstCaption = await page
      .getByTestId("polaroid-caption")
      .textContent();

    // Navigate to next photo
    await page.getByTestId("next-photo-btn").click();
    await expect(page.getByTestId("polaroid-caption")).not.toHaveText(
      firstCaption ?? ""
    );

    // Tap to expand photo lightbox and close it
    await page.getByTestId("expand-photo-btn").click();
    await expect(page.getByTestId("photo-lightbox")).toBeVisible();
    await page.getByTestId("close-lightbox-btn").click();
    await expect(page.getByTestId("photo-lightbox")).toBeHidden();

    // Transition to Scene 6: Love Letter
    await page.getByTestId("memories-next-btn").click();
    await expect(page.getByTestId("scene-letter")).toBeVisible({
      timeout: 4000,
    });

    // 8. Love letter displays
    await expect(page.getByTestId("love-letter-content")).toBeVisible();

    // Test Secret Heart Lock modal
    await page.getByTestId("open-secret-btn").click();
    await expect(page.getByTestId("secret-modal")).toBeVisible();
    await page.getByTestId("secret-input").fill("manisha");
    await page.getByTestId("secret-unlock-btn").click();
    await expect(page.getByTestId("secret-unlocked-content")).toBeVisible();
    await page.getByText("Keep in My Heart").click();
    await expect(page.getByTestId("secret-modal")).toBeHidden();

    // Transition to Scene 7: Final Surprise
    await page.getByTestId("letter-next-btn").click();
    await expect(page.getByTestId("scene-final")).toBeVisible({
      timeout: 4000,
    });

    // 9. Final surprise works (Hug explosion + Hidden Gift Box)
    await page.getByTestId("send-hug-btn").click();
    await expect(page.getByTestId("final-personal-message")).toBeVisible();

    await page.getByTestId("open-gift-btn").click();
    await expect(page.getByTestId("gift-modal")).toBeVisible();
    await page.getByTestId("tap-gift-box-btn").click();
    await expect(page.getByTestId("gift-opened-content")).toBeVisible();
    await page.getByText("Aww, Thank You! ❤️").click();
    await expect(page.getByTestId("gift-modal")).toBeHidden();

    // 10. Replay works -> returns cleanly to Scene 1: Welcome
    await page.getByTestId("replay-btn").click();
    await expect(page.getByTestId("scene-welcome")).toBeVisible({
      timeout: 4000,
    });

    expect(consoleErrors).toEqual([]);
  });
});
