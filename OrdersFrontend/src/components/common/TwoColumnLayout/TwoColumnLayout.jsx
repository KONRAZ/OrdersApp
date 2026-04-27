import React from 'react';
import styles from './TwoColumnLayout.module.css';

const TwoColumnLayout = ({ 
  leftColumn, 
  rightColumn, 
  leftColumnWidth = '40%', 
  rightColumnWidth = '60%' 
}) => {
  return (
    <div className={styles.twoColumnLayout}>
      <div 
        className={styles.leftColumn}
        style={{ flex: `0 0 ${leftColumnWidth}` }}
      >
        {leftColumn}
      </div>
      <div 
        className={styles.rightColumn}
        style={{ flex: `0 0 ${rightColumnWidth}` }}
      >
        {rightColumn}
      </div>
    </div>
  );
};

export default TwoColumnLayout;
