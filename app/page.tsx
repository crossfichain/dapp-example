import { Box, Container, Typography } from '@mui/material';
import { Header } from '@/components/Header';
import { NetworkSwitcher } from './components/NetworkSwitcher';
import { AccountWidget } from './components/AccountWidget';
import { SignMessageWidget } from './components/SignMessageWidget';
import { SendTxWidget } from './components/SendTxWidget';

export default function Home() {
  return (
    <div>
      <main>
        <Container sx={{ height: '100vh' }}>
          <Header />
          <Box display={'flex'} gap={3}>
            <AccountWidget />
            <NetworkSwitcher />
          </Box>
          <SignMessageWidget />
          <SendTxWidget />
        </Container>
      </main>
    </div>
  );
}
