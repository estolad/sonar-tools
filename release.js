const installer = document.querySelector('#installer');
const checksum = document.querySelector('#checksum');
const status = document.querySelector('#release-status');
const repository = 'https://github.com/estolad/sonar-tools';

async function showLatestRelease() {
  const result = await fetch('https://api.github.com/repos/estolad/sonar-tools/releases/latest');
  if (!result.ok) return;

  const { tag_name: tag, assets } = await result.json();
  if (!/^v\d+\.\d+\.\d+$/.test(tag) || !Array.isArray(assets)) return;

  const version = tag.slice(1);
  const setup = `SonarTools-Setup-${version}.exe`;
  if (!assets.some(({ name }) => name === setup) || !assets.some(({ name }) => name === 'SHA256SUMS.txt')) return;

  const base = `${repository}/releases/download/${tag}`;
  installer.href = `${base}/${setup}`;
  installer.textContent = 'Download for Windows';
  checksum.href = `${base}/SHA256SUMS.txt`;
  status.textContent = `Version ${version} · Windows 64-bit · Free for personal and commercial use`;
}

showLatestRelease().catch(() => {
  // The release listing and verification instructions are still available.
});
