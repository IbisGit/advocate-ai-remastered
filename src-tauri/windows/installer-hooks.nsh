Caption "Adv AI Installer"
!macro NSIS_HOOK_PREINSTALL
  DetailPrint "Installing Advocate AI and its bundled local AI model..."
!macroend
!macro NSIS_HOOK_PREFINISHPAGE
  !ifdef MUI_FINISHPAGE_RUN
    !undef MUI_FINISHPAGE_RUN
  !endif
!macroend
