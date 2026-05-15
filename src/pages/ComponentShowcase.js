import React from 'react';
import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import Textarea from '../components/Textarea/Textarea';
import Select from '../components/Select/Select';
import Checkbox from '../components/Checkbox/Checkbox';
import Radio from '../components/Radio/Radio';
import Card from '../components/Card/Card';
import Modal from '../components/Modal/Modal';
import './ComponentShowcase.css';

const ComponentShowcase = () => {
  return (
    <div className="component-showcase" data-testid="component-showcase">
      <div className="showcase-container">
        <h1>UI Component Library</h1>
        <p className="subtitle">Visual Regression Testing Showcase</p>

        {/* Buttons Section */}
        <section className="showcase-section" data-testid="buttons-section">
          <h2>Buttons</h2>
          <div className="components-grid">
            <div className="component-item">
              <h3>Primary Button</h3>
              <Button variant="primary" data-testid="button-primary">
                Primary Button
              </Button>
            </div>
            <div className="component-item">
              <h3>Secondary Button</h3>
              <Button variant="secondary" data-testid="button-secondary">
                Secondary Button
              </Button>
            </div>
            <div className="component-item">
              <h3>Danger Button</h3>
              <Button variant="danger" data-testid="button-danger">
                Danger Button
              </Button>
            </div>
            <div className="component-item">
              <h3>Disabled Button</h3>
              <Button disabled data-testid="button-disabled">
                Disabled Button
              </Button>
            </div>
          </div>
        </section>

        {/* Forms Section */}
        <section className="showcase-section" data-testid="forms-section">
          <h2>Form Elements</h2>
          <div className="forms-grid">
            <div className="form-item">
              <label>Text Input</label>
              <Input
                type="text"
                placeholder="Enter text"
                data-testid="input-text"
              />
            </div>
            <div className="form-item">
              <label>Email Input</label>
              <Input
                type="email"
                placeholder="Enter email"
                data-testid="input-email"
              />
            </div>
            <div className="form-item">
              <label>Password Input</label>
              <Input
                type="password"
                placeholder="Enter password"
                data-testid="input-password"
              />
            </div>
            <div className="form-item">
              <label>Disabled Input</label>
              <Input
                type="text"
                placeholder="Disabled input"
                disabled
                data-testid="input-disabled"
              />
            </div>
            <div className="form-item">
              <label>Textarea</label>
              <Textarea
                placeholder="Enter text here..."
                data-testid="textarea-default"
              />
            </div>
            <div className="form-item">
              <label>Select</label>
              <Select data-testid="select-default">
                <option>Select an option</option>
                <option>Option 1</option>
                <option>Option 2</option>
                <option>Option 3</option>
              </Select>
            </div>
            <div className="form-item">
              <Checkbox
                label="Default Checkbox"
                data-testid="checkbox-default"
              />
            </div>
            <div className="form-item radio-group" data-testid="radio-group">
              <div>
                <Radio
                  name="radio-example"
                  label="Radio Option 1"
                  value="option1"
                />
              </div>
              <div>
                <Radio
                  name="radio-example"
                  label="Radio Option 2"
                  value="option2"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="showcase-section" data-testid="cards-section">
          <h2>Cards</h2>
          <div className="cards-grid">
            <div data-testid="card-basic">
              <Card
                title="Basic Card"
                description="This is a basic card component with a title and description."
              />
            </div>
            <div data-testid="card-with-image">
              <Card
                title="Card with Image"
                description="This card includes an image."
                image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%230066cc' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3ECard Image%3C/text%3E%3C/svg%3E"
              />
            </div>
            <div data-testid="card-with-actions">
              <Card
                title="Card with Actions"
                description="This card has action buttons."
                actions={
                  <>
                    <Button variant="primary" style={{ marginRight: '8px' }}>
                      Action 1
                    </Button>
                    <Button variant="secondary">Action 2</Button>
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Modal Section */}
        <section className="showcase-section" data-testid="modal-section">
          <h2>Modal</h2>
          <div className="modal-container" data-testid="modal-container">
            <Modal title="Sample Modal">
              <p>This is a sample modal dialog. Click the close button to dismiss it.</p>
            </Modal>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentShowcase;
