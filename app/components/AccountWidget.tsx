'use client';
import { Card, CardContent, Typography } from '@mui/material';
import { useAccount, useBalance } from 'wagmi';

export function AccountWidget() {
  const { address, isConnecting } = useAccount();
  const { data, isLoading } = useBalance({ address });

  return (
    <Card sx={{ mt: 3, flexGrow: 0.5 }}>
      <CardContent>
        <Typography variant="h6">Address</Typography>
        {isConnecting ? <Typography>Loading...</Typography> : <Typography sx={{ mt: 1 }}>{address}</Typography>}
        <Typography variant="h6">Balance</Typography>
        {isLoading ? (
          <Typography>Loading...</Typography>
        ) : (
          <Typography sx={{ mt: 1 }}>{data ? `${data.formatted} ${data.symbol}` : 'No Data'}</Typography>
        )}
      </CardContent>
    </Card>
  );
}
