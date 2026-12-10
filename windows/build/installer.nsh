; propone Lettore PEC in "Apri con" per i .eml, senza cambiare il programma predefinito
!macro customInstall
  WriteRegStr HKCU "Software\Classes\LettorePEC.eml" "" "Messaggio di posta (.eml)"
  WriteRegStr HKCU "Software\Classes\LettorePEC.eml\DefaultIcon" "" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr HKCU "Software\Classes\LettorePEC.eml\shell\open\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" "%1"'
  WriteRegStr HKCU "Software\Classes\.eml\OpenWithProgids" "LettorePEC.eml" ""
  System::Call 'shell32::SHChangeNotify(i 0x8000000, i 0, p 0, p 0)'
!macroend

!macro customUnInstall
  DeleteRegKey HKCU "Software\Classes\LettorePEC.eml"
  DeleteRegValue HKCU "Software\Classes\.eml\OpenWithProgids" "LettorePEC.eml"
!macroend
