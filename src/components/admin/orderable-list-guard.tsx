'use client';

import * as React from 'react';
import { Button, useListQuery } from '@payloadcms/ui';

export function OrderableListGuard() {
  const { handleSortChange, orderableFieldName, query } = useListQuery();
  const fieldName = orderableFieldName || '_order';
  const currentSort = query?.sort;
  const didAutoSortRef = React.useRef(false);

  React.useEffect(() => {
    if (didAutoSortRef.current) return;
    if (!handleSortChange) return;
    if (currentSort !== fieldName) {
      didAutoSortRef.current = true;
      void handleSortChange(fieldName);
    } else {
      didAutoSortRef.current = true;
    }
  }, [currentSort, fieldName, handleSortChange]);

  if (currentSort === fieldName || currentSort === `-${fieldName}`) {
    return null;
  }

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        padding: '8px 12px',
        marginBottom: '12px',
        borderRadius: 'var(--style-radius-m)',
        border: '1px solid var(--theme-elevation-150)',
        backgroundColor: 'var(--theme-elevation-50)',
        fontSize: '13px',
      }}
    >
      <span style={{ color: 'var(--theme-elevation-750)' }}>
        Sort by the <strong>Order</strong> column (top = first on site) to drag
        and drop rows.
      </span>
      <Button
        buttonStyle="secondary"
        size="small"
        margin={false}
        onClick={() => handleSortChange?.(fieldName)}
      >
        Sort by Order
      </Button>
    </div>
  );
}
