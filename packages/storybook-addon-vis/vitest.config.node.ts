import { defineProject } from 'vitest/config'

// https://vitejs.dev/config/
export default defineProject({
	test: {
		name: 'sav:node',
		include: [
			'src/bin/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.ts',
			'src/vitest-plugin/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.ts',
			'src/preview/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.ts',
			'src/node/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.ts',
			'src/server/**/*.{spec,test,unit,accept,integrate,system,study,perf,stress}.ts',
		],
	},
})
