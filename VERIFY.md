# Verify a Sonar Tools download

Download the Windows installer and `SHA256SUMS.txt` from the same [Sonar Tools release](https://github.com/estolad/sonar-tools/releases). Open PowerShell in the download folder and replace `VERSION` with the version in your installer’s name.

```powershell
Get-FileHash .\SonarTools-Setup-VERSION.exe -Algorithm SHA256
Get-Content .\SHA256SUMS.txt
```

Compare the `Hash` with the value next to the exact installer file name. Capitalization does not matter. If they differ, discard the download and report it through the [public issue tracker](https://github.com/estolad/sonar-tools/issues).

The checksum checks that the file matches the published checksum. It cannot independently authenticate the publisher. Sonar Tools installers are currently unsigned, so Windows may display a SmartScreen or unknown-publisher prompt. The installer runs for the current user without elevation. If you report a verification problem, share the version, file name and hash without posting local paths or install logs.
