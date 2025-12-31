import React from 'react';
import { DatePicker, Space, Typography } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { ConfigProvider } from 'antd';
import 'dayjs/locale/vi'; // import locale tiếng Việt
const { RangePicker } = DatePicker;

const getYearMonth = date => date.year() * 12 + date.month();

const disabled7DaysDate = (current, { from, type }) => {
  if (from) {
    const minDate = from.add(-6, 'days');
    const maxDate = from.add(6, 'days');
    switch (type) {
      case 'year':
        return current.year() < minDate.year() || current.year() > maxDate.year();
      case 'month':
        return (
          getYearMonth(current) < getYearMonth(minDate) ||
          getYearMonth(current) > getYearMonth(maxDate)
        );
      default:
        return Math.abs(current.diff(from, 'days')) >= 7;
    }
  }
  return false;
};

const ChooseDate = ({ setSelectedRange }) => {
  return (
    <ConfigProvider locale={viVN}>
        <Space >
        <Typography.Title level={5}>Chọn ngày:</Typography.Title>
        <RangePicker
            disabledDate={disabled7DaysDate}
            onChange={(dates) => {
            if (dates && dates.length === 2) {
                setSelectedRange([dates[0].toDate(), dates[1].toDate()]);
            } else {
                setSelectedRange([null, null]);
            }
            }}
        />
        </Space>
    </ConfigProvider>
  );
};

export default ChooseDate;
