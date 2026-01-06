#!/bin/bash
set -euo pipefail

json=$(./read_file.sh)

# Parse snooze duration (e.g. "8m") into seconds
snooze_seconds=$(./input_to_seconds.js "${snooze_duration:-8m}")

# New timer ID is an absolute timestamp in ms (string)
new_timer_id=$(./calculate_timestamp.js "$snooze_seconds")

# Re-add the exact same timer payload under the new ID
./add_timer.js "$new_timer_id" "$timer_message" "$timer_is_pomodoro" "$json" > "${alfred_workflow_cache}/timers.json"

# Optional: print something useful to debugger
echo "$new_timer_id"
