'use client';
import { Box, Button, Typography } from '@mui/material';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { metaMask } from 'wagmi/connectors';

export function Header() {
  const { address, isConnected, chain } = useAccount();
  const { connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', p: 2 }}>
      <Typography variant="h5">CrossFi DApp</Typography>

      {!isConnected ? (
        <Button variant="contained" onClick={() => connect({ connector: metaMask() })} disabled={isPending}>
          {isPending ? 'Connecting...' : 'Connect Wallet'}
        </Button>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: 2 }}>
          <Typography>
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </Typography>
          <Typography>{chain?.name}</Typography>
          <Button variant="outlined" onClick={() => disconnect()}>
            Disconnect
          </Button>
        </Box>
      )}
    </Box>
  );
}
