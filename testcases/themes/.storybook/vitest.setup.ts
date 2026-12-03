import { vis } from 'storybook-addon-vis/vitest-setup'

vis.setup({
	auto: {
		light() {
			document.documentElement.classList.remove('dark')
		},
		dark() {
			document.documentElement.classList.add('dark')
		},
	},
})
