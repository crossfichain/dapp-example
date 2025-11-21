'use client';
import { Card, CardContent, Typography, TextField, Button, Box } from '@mui/material';
import { useState } from 'react';
import { useSignMessage } from 'wagmi';

export function SignMessageWidget() {
  const [message, setMessage] = useState('');
  const [signature, setSignature] = useState('');

  const { signMessageAsync, isPending } = useSignMessage();

  const handleSign = async () => {
    try {
      const sig = await signMessageAsync({ message });
      setSignature(sig);
    } catch (error) {
      console.error(error);
    }
  };

  const onResetInput = async () => {
    setMessage('');
    setSignature('');
  };

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6">Sign Message</Typography>

        <TextField
          label="Message"
          fullWidth
          sx={{ mt: 2 }}
          value={message}
          onChange={e => setMessage(e.target.value)}
        />

        <Box display={'flex'} gap={1}>
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleSign} disabled={isPending}>
            {isPending ? 'Signing...' : 'Sign'}
          </Button>

          <Button variant="outlined" sx={{ mt: 2 }} onClick={onResetInput} disabled={isPending}>
            {'Clear'}
          </Button>
        </Box>

        {signature && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2">Signature:</Typography>
            <Typography variant="caption" sx={{ wordBreak: 'break-all' }}>
              {signature}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
