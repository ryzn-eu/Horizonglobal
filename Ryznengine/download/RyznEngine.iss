; Ryzn Engine • Horizon™ Europee
#define Product "Ryzn Engine"
#define Publisher "Horizon™ Europee"
#define Version "1.0.0"
[Setup]
SetupArchitecture=x64
AppPublisherURL=https://sb-horizon.eu/Ryznengine/
AppSupportURL=https://sb-horizon.eu/Ryznengine/
AppId={{61F8A092-B332-460B-B690-D14EFB773394}
AppName={#Product}
AppPublisher={#Publisher}
AppVersion={#Version}
VersionInfoVersion=1.0.0.0
VersionInfoCompany={#Publisher}
VersionInfoProductName={#Product}
VersionInfoDescription=Ryzn Engine Installer
AppCopyright=© Horizon™ Europee
DefaultDirName={localappdata}\Programs\Ryzn Engine
DefaultGroupName={#Product}
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=lowest
DisableProgramGroupPage=yes
OutputDir=Output
OutputBaseFilename=Ryzn-Engine-1.0.0-Windows-x64
SetupIconFile=ryzn.ico
UninstallDisplayIcon={app}\RyznEngine.exe
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern
CloseApplications=yes
[Languages]
Name: "italian"; MessagesFile: "compiler:Languages\Italian.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"
[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked
[Files]
Source: "payload\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
[Icons]
Name: "{group}\Ryzn Engine"; Filename: "{app}\RyznEngine.exe"; WorkingDir: "{app}"
Name: "{autodesktop}\Ryzn Engine"; Filename: "{app}\RyznEngine.exe"; Tasks: desktopicon
[Run]
Filename: "{app}\RyznEngine.exe"; Description: "{cm:LaunchProgram,Ryzn Engine}"; Flags: nowait postinstall skipifsilent
