/** Platform hints used for shortcut labels and copy. */
export const isMacLike =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/i.test(`${navigator.platform} ${navigator.userAgent}`);

export const searchShortcut = isMacLike ? "⌘K" : "Ctrl K";
