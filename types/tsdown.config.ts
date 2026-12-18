// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['index.ts'],
    format: ['cjs'],
    dts: { emitDtsOnly: true },
    clean: true,
});
