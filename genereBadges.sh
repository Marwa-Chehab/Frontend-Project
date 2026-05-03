#!/bin/bash

# Check if the report files exist
if [[ -f "lintes_report.txt" ]]; then
  NBERRJS=$(grep -e "^ERROR" lintes_report.txt | wc -l)
  NBWARNJS=$(grep -e "^WARNING" lintes_report.txt | wc -l)
else
  NBERRJS=0
  NBWARNJS=0
fi

if [[ -f "linthtml_report.txt" ]]; then
  NBERRHTML=$(grep -e "^ERROR" linthtml_report.txt | wc -l)
  NBWARNHTML=$(grep -e "^WARNING" linthtml_report.txt | wc -l)
else
  NBERRHTML=0
  NBWARNHTML=0
fi

colorjs="green"
colorhtml="green"

if [[ $NBERRJS -gt 0 ]]; then 
  colorjs="red"
elif [[ $NBWARNJS -gt 0 ]]; then 
  colorjs="orange"
fi

if [[ $NBERRHTML -gt 0 ]]; then 
  colorhtml="red"
elif [[ $NBWARNHTML -gt 0 ]]; then 
  colorhtml="orange"
fi

anybadge -o -l "ESLint - Javascript" -v "$NBERRJS $NBWARNJS" -c "$colorjs" -f "badge_lint-js.svg"
anybadge -o -l "HTMLHint - HTML" -v "$NBERRHTML $NBWARNHTML" -c "$colorhtml" -f "badge_lint-html.svg"