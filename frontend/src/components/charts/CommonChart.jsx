import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import highcharts3d from 'highcharts/highcharts-3d';

// highcharts3d(Highcharts);

const CommonChart = ({ chartType, seriesData, titleText, categories }) => {
  const baseOptions = {
    chart: {
      type: chartType,
      options3d: {
        enabled: true,
        alpha: 15,
        beta: 15,
        depth: 50,
        viewDistance: 25,
      },
      backgroundColor: 'transparent',
    },
    title: {
      text: titleText,
      style: { fontWeight: 'bold' },
    },
    credits: { enabled: false },
  };

  const getChartOptions = () => {
    switch (chartType) {
      case 'pie':
        return {
          ...baseOptions,
          chart: { ...baseOptions.chart, type: 'pie' },
          series: [
            {
              type: 'pie',
              name: 'Count',
              data: seriesData.map(item => [item.name, item.y]),
            },
          ],
          plotOptions: {
            pie: {
              allowPointSelect: true,
              cursor: 'pointer',
              depth: 35,
              dataLabels: { enabled: true, format: '<b>{point.name}</b>: {point.y}' },
            },
          },
        };

      case 'column':
        return {
          ...baseOptions,
          chart: { ...baseOptions.chart, type: 'column' },
          xAxis: { categories, title: { text: null } },
          yAxis: { title: { text: 'Value' } },
          series: [
            {
              name: 'Count',
              data: seriesData.map(item => item.y),
              colorByPoint: true,
            },
          ],
          plotOptions: { column: { depth: 25 } },
        };

      case 'bar':
        return {
          ...baseOptions,
          chart: { ...baseOptions.chart, type: 'bar' },
          xAxis: { categories, title: { text: null } },
          yAxis: { title: { text: 'Value' } },
          series: [
            {
              name: 'Count',
              data: seriesData.map(item => item.y),
              colorByPoint: true,
            },
          ],
          plotOptions: { bar: { depth: 25 } },
        };

        case 'line':
          return {
            ...baseOptions,
            chart: { ...baseOptions.chart, type: 'line' },
            xAxis: {
              categories,
              title: { text: null },
            },
            yAxis: { title: { text: 'Value' } },
            series: [
              {
                name: 'Count',
                data: seriesData.map(item => item.y), 
              },
            ],
            plotOptions: {
              line: {
                depth: 25,
              },
            },
          };


      default:
        return {};
    }
  };

  const options = getChartOptions();

  return (
        <HighchartsReact highcharts={Highcharts} options={options} />
  );
};

export default CommonChart;
