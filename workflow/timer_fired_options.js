#!/usr/bin/env osascript -l JavaScript

function run(argv) {
  ObjC.import("stdlib");

  const message = $.getenv("timer_message") || "Beep-beep, timer went off!";
  const isPomodoro = $.getenv("timer_is_pomodoro") || "false";
  const snoozeDuration = $.getenv("snooze_duration") || "8m";

  const items = [
    {
      uid: "snooze",
      title: `Snooze (${snoozeDuration})`,
      subtitle: message,
      arg: "snooze",
      variables: {
        timer_message: message,
        timer_is_pomodoro: isPomodoro,
      },
    },
    {
      uid: "dismiss",
      title: "Dismiss",
      subtitle: message,
      arg: "dismiss",
      // No variables needed; branch should no-op.
    },
  ];

  return JSON.stringify({ items });
}
