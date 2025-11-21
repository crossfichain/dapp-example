'use client';
import { Card, CardContent, Typography, TextField, Button, Stack } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useCallback, useEffect, useState } from 'react';
import { Address, isAddress, parseEther } from 'viem';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';

export function SendTxWidget() {
  const { enqueueSnackbar } = useSnackbar();
  const { data, error, isPending, isError, sendTransaction, reset: resetTransaction } = useSendTransaction();
  const { data: receipt, isLoading } = useWaitForTransactionReceipt({
    hash: data,
  });
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const resetData = () => {
    setAmount('0');
    setRecipient('');
  };

  const handleSend = async () => {
    if (amount.length === 0) {
      enqueueSnackbar('Please fill amount', { variant: 'warning' });
    }

    if (!isAddress(recipient)) {
      enqueueSnackbar('Please fill correct recipient', { variant: 'warning' });
    }

    sendTransaction({
      to: recipient as Address,
      value: parseEther(amount),
    });

    enqueueSnackbar('Transaction sent', { variant: 'success' });
    resetData();
  };

  useEffect(() => {
    if (isError) {
      enqueueSnackbar(`Transaction failed: ${error?.message}`, { variant: 'error' });
    }

    if (receipt) {
      enqueueSnackbar(`Transaction mined in block ${receipt.blockNumber}`, { variant: 'success' });
    }
  }, [isError, receipt]);

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6">Send Native Transaction</Typography>

        <TextField
          label="Recipient"
          fullWidth
          sx={{ mt: 2 }}
          value={recipient}
          onChange={e => setRecipient(e.target.value)}
        />

        <TextField
          label="Amount XFI"
          type="number"
          fullWidth
          sx={{ mt: 2 }}
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <Button variant="contained" loading={isPending || isLoading} sx={{ mt: 2 }} onClick={handleSend}>
          Send
        </Button>
        {receipt && (
          <Stack>
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              Transaction hash: {receipt.transactionHash}
            </Typography>
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              Block: {receipt.blockNumber}
            </Typography>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
