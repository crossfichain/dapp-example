'use client';
import { CHAIN_CONFIG } from '@/connector';
import { Card, CardContent, MenuItem, TextField, Typography } from '@mui/material';
import { useAccount, useSwitchChain } from 'wagmi';

export function NetworkSwitcher() {
  const { chain } = useAccount();
  const { switchChain } = useSwitchChain();

  return (
    <Card sx={{ mt: 3, flexGrow: 0.5 }}>
      <CardContent>
        <Typography variant="h6">Network</Typography>

        <TextField
          select
          fullWidth
          sx={{ mt: 2 }}
          label="Select Network"
          value={chain?.id || ''}
          onChange={e => switchChain({ chainId: Number(e.target.value) })}
        >
          {Object.values(CHAIN_CONFIG).map(net => (
            <MenuItem key={net.chanId} value={net.chanId}>
              {net.name}
            </MenuItem>
          ))}
        </TextField>
      </CardContent>
    </Card>
  );
}
