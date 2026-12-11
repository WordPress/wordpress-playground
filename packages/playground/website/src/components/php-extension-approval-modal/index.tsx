import { Notice, __experimentalText as Text } from '@wordpress/components';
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
		<Modal title="Load PHP extensions?" onRequestClose={deny}>
			<form
				className={css.modalForm}
				onSubmit={(e) => {
					e.preventDefault();
					answerPHPExtensionApproval(true);
				}}
			>
				<Text>
					This link asks <b>{request.siteName}</b> to load PHP
					extensions that the Playground team did not review:
				</Text>
				<ul>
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
						? 'A PHP extension can read and change this Playground, ' +
							'every other Playground saved in this browser, and ' +
							'any local directory you connected. Load it only if ' +
							'you trust its author.'
						: 'A PHP extension can read and change everything in ' +
							'this Playground. Load it only if you trust its ' +
							'author.'}
				</Notice>
				<ModalButtons submitText="Load extensions" onCancel={deny} />
			</form>
		</Modal>
	);
}
