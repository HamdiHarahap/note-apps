import React from 'react';

class NoteActionButton extends React.Component {
  render() {
    const { variant, onClick, children } = this.props;

    return (
      <button
        className={`note-item__${variant}-button`}
        type="button"
        onClick={onClick}
        data-testid={`note-item-${variant}-button`}
      >
        {children}
      </button>
    );
  }
}

export default NoteActionButton;
