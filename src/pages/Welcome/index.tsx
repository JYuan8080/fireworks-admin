import { PageContainer } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { Col, Flex, Row } from 'antd';
import React from 'react';
import GreetingBanner from './components/GreetingBanner';
import RecentOptLogs from './components/RecentOptLogs';
import TodoPanel from './components/TodoPanel';

const Welcome: React.FC = () => {
  const access = useAccess();
  const showOptLog = !!access.canOptLog;

  return (
    <PageContainer title={false}>
      <Flex vertical gap={16}>
        <GreetingBanner />
        <Row gutter={[16, 16]} align="stretch">
          {showOptLog && (
            <Col xs={24} xl={16}>
              <RecentOptLogs />
            </Col>
          )}
          <Col xs={24} xl={showOptLog ? 8 : 24}>
            <TodoPanel />
          </Col>
        </Row>
      </Flex>
    </PageContainer>
  );
};

export default Welcome;
