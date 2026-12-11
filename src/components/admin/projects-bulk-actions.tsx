'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  toast,
  useConfig,
  useRouteCache,
  useSelection,
} from '@payloadcms/ui';

export function ProjectsBulkActions() {
  const { count, getQueryParams, selectAll, toggleAll } = useSelection();
  const { config } = useConfig();
  const { clearRouteCache } = useRouteCache();
  const router = useRouter();
  const [busyAction, setBusyAction] = React.useState<
    'activate' | 'deactivate' | 'delete' | null
  >(null);
  const [confirmDeleteCount, setConfirmDeleteCount] = React.useState<
    number | null
  >(null);

  if (count === 0) {
    return null;
  }

  const confirmDelete = confirmDeleteCount === count;
  const apiBase = config?.routes?.api || '/api';
  const query = getQueryParams();

  async function runBulkPatch(published: boolean) {
    const actionKey = published ? 'activate' : 'deactivate';
    setBusyAction(actionKey);
    try {
      const res = await fetch(`${apiBase}/projects${query}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.errors?.[0]?.message || `Request failed (${res.status})`,
        );
      }
      toast.success(
        published
          ? `Activated ${count} selected project${count === 1 ? '' : 's'}.`
          : `Deactivated ${count} selected project${count === 1 ? '' : 's'}.`,
      );
      setConfirmDeleteCount(null);
      if (selectAll !== 'none') {
        toggleAll();
      }
      clearRouteCache();
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Failed to update selected rows.',
      );
    } finally {
      setBusyAction(null);
    }
  }

  async function runBulkDelete() {
    if (!confirmDelete) {
      setConfirmDeleteCount(count);
      return;
    }
    setBusyAction('delete');
    try {
      const res = await fetch(`${apiBase}/projects${query}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.errors?.[0]?.message || `Request failed (${res.status})`,
        );
      }
      toast.success(
        `Deleted ${count} selected project${count === 1 ? '' : 's'}.`,
      );
      setConfirmDeleteCount(null);
      if (selectAll !== 'none') {
        toggleAll();
      }
      clearRouteCache();
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Failed to delete selected rows.',
      );
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div
      role="region"
      aria-label="Bulk project actions"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '10px 14px',
        marginBottom: '12px',
        borderRadius: 'var(--style-radius-m)',
        border: '1px solid var(--theme-elevation-150)',
        backgroundColor: 'var(--theme-elevation-50)',
      }}
    >
      <span
        style={{
          fontSize: '13px',
          fontWeight: 500,
          color: 'var(--theme-elevation-800)',
        }}
      >
        {count} project{count === 1 ? '' : 's'} selected
      </span>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Button
          buttonStyle="secondary"
          size="small"
          disabled={busyAction !== null}
          onClick={() => runBulkPatch(true)}
          margin={false}
        >
          {busyAction === 'activate' ? 'Activating...' : 'Activate'}
        </Button>

        <Button
          buttonStyle="secondary"
          size="small"
          disabled={busyAction !== null}
          onClick={() => runBulkPatch(false)}
          margin={false}
        >
          {busyAction === 'deactivate' ? 'Deactivating...' : 'Deactivate'}
        </Button>

        <Button
          buttonStyle="error"
          size="small"
          disabled={busyAction !== null}
          onClick={runBulkDelete}
          margin={false}
        >
          {busyAction === 'delete'
            ? 'Deleting...'
            : confirmDelete
              ? `Confirm Delete (${count})`
              : 'Delete'}
        </Button>

        {confirmDelete && (
          <Button
            buttonStyle="subtle"
            size="small"
            disabled={busyAction !== null}
            onClick={() => setConfirmDeleteCount(null)}
            margin={false}
          >
            Cancel
          </Button>
        )}

        <Button
          buttonStyle="subtle"
          size="small"
          disabled={busyAction !== null}
          onClick={() => toggleAll()}
          margin={false}
        >
          Clear
        </Button>
      </div>
    </div>
  );
}
