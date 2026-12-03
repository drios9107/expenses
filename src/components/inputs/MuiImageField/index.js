import { useController } from 'react-hook-form'
import { Box, FormHelperText, IconButton, Typography } from '@mui/material'
import { useCallback, useMemo } from 'react'
import DeleteIcon from '@mui/icons-material/Delete'
import Image from 'next/image'
import { useToast } from '@/hooks/useToast'
import { messages } from '@/utils/messages'

const MAX_SIZE = 1024 * 1024
const SIZE = 155

export default function MuiImageField({ control, fieldName, errors, options = {} }) {
	const { field } = useController({ name: fieldName, control })
	const { label = 'Image', disabled = false } = options
	const { toastError } = useToast()

	const value = field.value // { file, preview, base64 } | null
	const handleChange = useCallback(
		async e => {
			const file = e.target.files?.[0]
			if (!file) return

			if (file.size > MAX_SIZE) {
				toastError(messages.file_size_exceeded)
				e.target.value = ''
				return
			}

			const base64 = await fileToBase64(file)
			field.onChange({ file, preview: base64, base64 })
		},
		[field, toastError]
	)

	const handleRemove = useCallback(() => {
		field.onChange(null)
	}, [field])

	const preview = useMemo(() => value?.preview, [value])
	console.log('***value:', value)

	console.log('***preview:', preview)

	return (
		<Box sx={styles.container}>
			<Box sx={{ position: 'relative', width: SIZE, height: SIZE }}>
				<Box
					component="label"
					sx={[
						styles.label,
						{
							borderColor: errors?.[fieldName] ? 'error.main' : 'divider',
							cursor: disabled ? 'not-allowed' : 'pointer',
							'&:hover': {
								borderColor: disabled ? 'divider' : 'primary.main',
								bgcolor: disabled ? 'action.hover' : 'action.selected'
							}
						}
					]}
				>
					{preview ? (
						<Box component="img" src={preview} alt="preview" sx={styles.preview} />
					) : (
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
							<Typography variant="body2" color="text.secondary">
								{label}
							</Typography>

							<Typography variant="caption" color="text.secondary">
								JPG, PNG o GIF
							</Typography>
							<Typography variant="caption" color="text.secondary" sx={{ marginTop: '-5px' }}>
								máx 1MB
							</Typography>
						</Box>
					)}

					<input
						type="file"
						accept=".jpg,.jpeg,.png,.gif,.webp"
						hidden
						disabled={disabled}
						onChange={handleChange}
					/>
				</Box>

				{preview && !disabled && (
					<IconButton
						size="small"
						onClick={e => {
							e.preventDefault()
							handleRemove()
						}}
						sx={[
							styles.iconButton,
							{
								'&:hover': { bgcolor: 'background.paper' }
							}
						]}
					>
						<DeleteIcon fontSize="small" />
					</IconButton>
				)}
			</Box>

			{errors?.[fieldName] && <FormHelperText error>{errors[fieldName].message}</FormHelperText>}
		</Box>
	)
}

const fileToBase64 = file =>
	new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.readAsDataURL(file)
		reader.onload = () => resolve(reader.result)
		reader.onerror = reject
	})

const styles = {
	container: { display: 'flex', flexDirection: 'column', gap: 1 },
	iconButton: {
		position: 'absolute',
		top: 4,
		right: 4,
		bgcolor: 'background.paper',
		boxShadow: 1
	},
	label: {
		position: 'relative',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		height: '100%',
		border: '2px dashed',
		overflow: 'hidden',
		borderRadius: 2,
		bgcolor: 'action.hover',
		transition: 'border-color 0.2s, background-color 0.2s'
	},
	preview: {
		position: 'absolute',
		inset: 0,
		width: '100%',
		height: '100%',
		objectFit: 'cover',
		display: 'block'
	}
}
