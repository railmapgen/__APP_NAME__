import { ActionIcon, Title } from '@mantine/core';
import { RMEnvBadge, RMWindowHeader } from '@railmapgen/mantine-components';
import rmgRuntime from '@railmapgen/rmg-runtime';
import { useTranslation } from 'react-i18next';
import { MdOutlineHelpOutline } from 'react-icons/md';

export default function WindowHeader() {
    const { t } = useTranslation();

    const environment = rmgRuntime.getEnv();
    const appVersion = rmgRuntime.getAppVersion();

    return (
        <RMWindowHeader>
            <Title>{t('__APP_DISPLAY_NAME__')}</Title>
            <RMEnvBadge env={environment} ver={appVersion} />

            <ActionIcon variant="subtle" color="gray" size="sm" aria-label={t('Help')} title={t('Help')} ml="auto">
                <MdOutlineHelpOutline />
            </ActionIcon>
        </RMWindowHeader>
    );
}
