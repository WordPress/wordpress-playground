import { Notice, __experimentalText as Text } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import {
	answerPHPExtensionApproval,
	usePendingPHPExtensionApproval,
} from '../../lib/php-extension-approval';
import { Modal } from '../modal';
import ModalButtons from '../modal/modal-buttons';
import css from '../modal/style.module.css';

export function PHPExtensionApprovalModal() {
	const request = usePendingPHPExtensionApproval();
	if (!request) {
		return null;
	}
	const deny = () => answerPHPExtensionApproval(false);
	return (
		<Modal
			title={__('Load PHP extensions?', 'playground-website')}
			onRequestClose={deny}
		>
			<form
				className={css.modalForm}
				onSubmit={(e) => {
					e.preventDefault();
					answerPHPExtensionApproval(true);
				}}
			>
				<Text>
					{__(
						'This link asks Playground to load PHP extensions that the Playground team did not review:',
						'playground-website'
					)}
				</Text>
				<ul style={{ maxHeight: '12rem', overflowY: 'auto' }}>
					{request.manifestUrls.map((manifestUrl) => (
						<li key={manifestUrl}>
							<Text style={{ wordBreak: 'break-all' }}>
								{manifestUrl}
							</Text>
						</li>
					))}
				</ul>
				<Notice status="warning" isDismissible={false}>
					{request.sharesStorageWithOtherPlaygrounds
						? __(
								'A PHP extension can read and change this Playground, every other Playground saved in this browser, and any local directory you connected. Load it only if you trust its author.',
								'playground-website'
							)
						: __(
								'A PHP extension can read and change everything in this Playground. Load it only if you trust its author.',
								'playground-website'
							)}
				</Notice>
				<ModalButtons
					submitText={__('Load extensions', 'playground-website')}
					onCancel={deny}
				/>
			</form>
		</Modal>
	);
}
