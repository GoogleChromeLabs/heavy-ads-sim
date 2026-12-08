# Heavy Ads Simulator

A React + Vite + TypeScript dashboard for testing and observing Chrome's [Heavy Ad Intervention](https://developer.chrome.com/docs/web-platform/heavy-ads-intervention) across all three resource thresholds.

## How Ad Classification Works in This Demo

Chrome only applies Heavy Ad Intervention to frames classified as ads. Rather than relying on ad-network heuristics, this simulator appends Chrome's built-in filter list debugging parameter (`?ad_filterlist_demo_param=1`) to the ad iframe URL (`/creative/headphones.html?ad_filterlist_demo_param=1`), as documented in [Ad detection in Chrome](https://developer.chrome.com/docs/ads/detection#manual_testing_with_demo_rule).

## Three Intervention Thresholds

An ad-tagged iframe without user interaction is unloaded by Chrome if it crosses any of:

Each test keeps going until Chrome removes the ad (or a safety cap is reached), so it does not depend on Chrome's exact byte or CPU-time count:

1. **Network Load (`> 4 MB`)**: Repeatedly downloads `/ad_image.png` (~7 MB, incompressible), capped at 24 MB.
2. **CPU Peak (`> 15s` in any `30s` window)**: Keeps the main thread busy continuously, capped at 28s.
3. **CPU Total (`> 60s` total CPU time)**: Busy 40% of the time (`200 ms` on / `300 ms` off ≈ `12s` per `30s` window), so the peak limit is never crossed and only `CpuTotalLimit` can fire. Reaching 60s takes ~2.5 min; capped at 120s.

## Project Layout

- `src/hooks/useSimulation.ts`: remounts the ad iframe per test and sends it the trigger command.
- `src/hooks/useReportingObserver.ts`: collects `HeavyAdIntervention` reports via `ReportingObserver`.
- `src/components/`: the simulation cards, ad viewport and report panel.
- `public/creative/headphones.html`: the 300 × 250 ad creative that runs the network and CPU workloads.

## Running Locally

```bash
npm install
npm run dev
```

### Chrome Testing Tips
- Set `chrome://flags/#heavy-ad-privacy-mitigations` to **Disabled** (and relaunch) for deterministic thresholds and no daily per-origin intervention cap.
- Do **not** click inside the `300 × 250` ad iframe before or during a test — user interaction exempts an ad frame from Heavy Ad Intervention.
- Keep the tab in the foreground during the **CPU Total** test so background timer throttling does not pause the duty-cycled slices.
- Inspect **DevTools → Application → Ads** (or **Rendering → Highlight ad frames**) and **DevTools → Issues** to see ad-frame highlighting and the specific `HeavyAdIssue` reason.

## License

This project is released under the Apache 2.0 License. See the enclosed [`LICENSE`](./LICENSE) for details.

## Contributing

We'd love to accept your patches and contributions to this project. See the enclosed [`CONTRIBUTING.md`](./CONTRIBUTING.md) for details.

## Disclaimer

This is not an officially supported Google product. This project is not
eligible for the [Google Open Source Software Vulnerability Rewards
Program](https://bughunters.google.com/open-source-security).

This project is intended for demonstration purposes only. It is not
intended for use in a production environment.
